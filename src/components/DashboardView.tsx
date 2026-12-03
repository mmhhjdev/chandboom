import { ChandAsset } from './ChandAsset';
import { ChandMascot } from './ChandMascot';
import { ChandIcon } from './icons/ChandIcon';
import React, { useState } from 'react';
import {
  TrendingDown,
  TrendingUp,
  MicOff,
} from 'lucide-react';
import { EmptyState } from './ui';
import { useApp } from '../context/AppContext';
import { formatToman, formatShamsiDate, toPersianDigits } from '../utils/formatters';
import { processFinancialAI } from '../services/aiService';
import { TransactionCategory, TransactionType } from '../types';
import { getCachedDashboardChat, setCachedDashboardChat } from '../utils/aiCache';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/initialData';
import { AiAssistantAction, getSupabaseClient } from '../lib/supabase';
import { createDongGroup, findOrCreateDongGroup, addDongExpense } from '../services/dongService';

interface DashboardViewProps {
  onOpenTransactionModal: () => void;
  onOpenDongModal?: () => void;
  onOpenDailyQuestsModal?: () => void;
  onOpenBankSmsModal?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

interface TransactionDraft {
  amount: number;
  type: TransactionType;
  clean_title: string;
  bank?: string | null;
  category: TransactionCategory;
  date?: string;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onOpenTransactionModal,
  onOpenDailyQuestsModal,
  onOpenBankSmsModal,
}) => {
  const {
    metrics,
    transactions,
    user,
    setActiveTab,
    addTransaction,
    addGoal,
    addReminder,
    openSubscriptionModal,
    hasAIAccess,
    isAuthenticated,
    setIsAuthModalOpen,
    syncAiQuotaFromServer,
  } = useApp();

  const [aiInput, setAiInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isExecutingAction, setIsExecutingAction] = useState(false);
  const speechRecognitionRef = React.useRef<any>(null);

  const [pendingDraft, setPendingDraft] = useState<TransactionDraft | null>(null);
  const [pendingAction, setPendingAction] = useState<AiAssistantAction | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const cached = getCachedDashboardChat();
    if (cached && cached.length > 0) return cached;
    return [
      {
        id: '1',
        sender: 'assistant',
        text: 'سلام! من «دستیار هوشمند چندبوم» هستم. می‌توانید هزینه‌ها و درآمدهایتان را به زبان ساده بنویسید (مثلاً: «خرید لیمو ۵۰ هزار تومان» یا «درآمد ۵۰ میلیون حقوق پروژه») یا برای گروه دنگ، هدف مالی و تحلیل وضعیت پیام دهید.',
        time: 'هم‌اکنون',
      },
    ];
  });

  React.useEffect(() => {
    setCachedDashboardChat(chatMessages);
  }, [chatMessages]);

  const recentTransactions = transactions.slice(0, 5);

  const budgetUsagePercent =
    user.monthly_budget_cap > 0
      ? Math.min(Math.round((metrics.totalExpense / user.monthly_budget_cap) * 100), 100)
      : 0;

  const quickPrompts = [
    'درآمد ۵۰ میلیون حقوق پروژه',
    'خرید لیمو ۵۰ هزار تومان',
    'برام تحلیل کن که تا چند ماه آینده میتونم چیکار بکنم',
    'یک گروه دنگ به نام سفر شمال با علی و رضا بساز',
    'راهکار پس‌انداز و کنترل مخارج',
  ];

  const handleConfirmDraft = async () => {
    if (!pendingDraft) return;
    await addTransaction({
      type: pendingDraft.type,
      amount: Math.max(0, Math.round(Number(pendingDraft.amount) || 0)),
      category: pendingDraft.category,
      description: pendingDraft.clean_title.trim() || (pendingDraft.type === 'income' ? 'درآمد' : 'هزینه'),
      account: pendingDraft.bank || 'کارت اصلی',
      date: pendingDraft.date || new Date().toISOString(),
    });

    const reply = `✅ تراکنش توسط «دستیار هوشمند چندبوم» با موفقیت ثبت شد:
• نوع: ${pendingDraft.type === 'expense' ? 'هزینه' : 'درآمد'}
• مبلغ: ${formatToman(pendingDraft.amount)}
• دسته‌بندی: ${pendingDraft.category}
• شرح: ${pendingDraft.clean_title}

این رکورد به جدول تراکنش‌های شما اضافه شد و تراز کل فوراً به‌روزرسانی گردید.`;

    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'assistant',
        text: reply,
        time: 'هم‌اکنون',
      },
    ]);

    setPendingDraft(null);
  };

  const handleConfirmPendingAction = async () => {
    if (!pendingAction || isExecutingAction) return;
    setIsExecutingAction(true);
    try {
      const { type } = pendingAction;
      const params = pendingAction.data || pendingAction.params || {};
      const supabase = getSupabaseClient();

      if (type === 'create_dong_group' || type === 'create_group') {
        if (!supabase || !user?.id || user.id === 'guest') {
          throw new Error('برای ساخت گروه دنگ ابتدا وارد حساب کاربری خود شوید.');
        }
        const groupName = String(params.name || '').trim();
        const membersList: string[] = Array.isArray(params.members)
          ? params.members.map((m: unknown) => String(m ?? '').trim()).filter(Boolean)
          : [];
        if (user.full_name && !membersList.includes(user.full_name)) {
          membersList.unshift(user.full_name);
        }
        const createdGroup = await createDongGroup(user.id, groupName || 'گروه دنگ جدید', membersList);
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'assistant',
            text: `✅ گروه دنگ «${createdGroup.name}» با اعضای (${(createdGroup.members || membersList).join('، ')}) با موفقیت ساخته شد.`,
            time: 'هم‌اکنون',
          },
        ]);
      } else if (type === 'add_deng_expense') {
        if (!supabase || !user?.id || user.id === 'guest') {
          throw new Error('برای ثبت خرج دنگ ابتدا وارد حساب کاربری خود شوید.');
        }
        const amount = Math.round(Number(params.amount) || 0);
        const groupName = String(params.group_name || 'سفر دوستانه');
        const title = String(params.title || 'خرج مشترک دنگ');
        const payer = String(params.payer || user?.full_name || 'من');
        const participants = Array.isArray(params.participants) && params.participants.length > 0
          ? params.participants
          : ['من'];
        const group = await findOrCreateDongGroup(user.id, groupName, participants);
        await addDongExpense({
          groupId: group.id,
          members: group.members.length ? group.members : participants,
          title,
          payer,
          amount,
          participants,
        });
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'assistant',
            text: `✅ خرج دنگ «${title}» به مبلغ ${formatToman(amount)} در گروه «${group.name}» ثبت شد.`,
            time: 'هم‌اکنون',
          },
        ]);
      } else if (type === 'create_goal') {
        const targetAmount = Math.round(Number(params.target_amount) || 0);
        await addGoal({
          title: params.title || 'هدف مالی هوشمند',
          target_amount: targetAmount,
          current_amount: 0,
          deadline: params.deadline || new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
          category: params.category || 'سایر',
          status: 'in_progress',
        });
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'assistant',
            text: `✅ هدف مالی «${params.title}» با مبلغ هدف ${formatToman(targetAmount)} با موفقیت ثبت شد.`,
            time: 'هم‌اکنون',
          },
        ]);
      } else if (type === 'create_reminder') {
        const remAmount = Math.round(Number(params.amount) || 0);
        await addReminder({
          title: params.title || 'یادآور مالی هوشمند',
          amount: remAmount,
          due_date: params.due_date || new Date().toISOString().split('T')[0],
          recurrence: params.recurrence || 'once',
          category: params.category || 'مسکن و قبوض',
          is_paid: false,
        });
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            sender: 'assistant',
            text: `✅ یادآور «${params.title}» به مبلغ ${formatToman(remAmount)} با موفقیت ثبت شد.`,
            time: 'هم‌اکنون',
          },
        ]);
      }
      setPendingAction(null);
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'assistant',
          text: err?.message || 'خطا در اجرای عملیات پیشنهادی.',
          time: 'هم‌اکنون',
        },
      ]);
    } finally {
      setIsExecutingAction(false);
    }
  };

  const handleSendPrompt = (textToSend: string) => {
    if (!textToSend.trim()) return;

    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    if (!hasAIAccess) {
      if (openSubscriptionModal) openSubscriptionModal();
      else setActiveTab('subscription');
      return;
    }

    const userText = textToSend.trim();
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: userText,
      time: 'لحظاتی پیش',
    };

    const updatedMessages = [...chatMessages, newMsg];
    setChatMessages(updatedMessages);
    setAiInput('');
    setIsTyping(true);

    processFinancialAI(userText, {
      metrics,
      monthlyCap: user.monthly_budget_cap,
      fullName: user.full_name,
      chatHistory: updatedMessages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        text: m.text,
      })),
    })
      .then(async (result) => {
        if (typeof result.remaining_queries === 'number') {
          syncAiQuotaFromServer(result.remaining_queries);
        }
        if (result.is_ambiguous) {
          // Ambiguity handling
          setChatMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'assistant',
              text: result.clarification_message || 'مبلغ دقیق یا نوع تراکنش مشخص نیست، لطفاً بفرمایید درآمد است یا هزینه؟',
              time: 'هم‌اکنون',
            },
          ]);
        } else if (result.is_transaction && ((result.transactions && result.transactions.length > 0) || result.transaction)) {
          // Every write is a draft until the user explicitly confirms it.
          const txList = result.transactions && result.transactions.length > 0
            ? result.transactions
            : [result.transaction!];

          if (txList.length === 1) {
            const tx = txList[0];
            setPendingAction(null);
            setPendingDraft({
              type: tx.type,
              amount: tx.amount,
              category: tx.category,
              clean_title: tx.title,
              date: tx.date,
            });
            setChatMessages((prev) => [
              ...prev,
              {
                id: (Date.now() + 1).toString(),
                sender: 'assistant',
                text: result.conversational_reply || 'پیش‌نویس تراکنش آماده است. در صورت نیاز نوع، مبلغ یا دسته‌بندی را ویرایش و سپس تأیید کنید.',
                time: 'هم‌اکنون',
              },
            ]);
          } else {
            setChatMessages((prev) => [
              ...prev,
              {
                id: (Date.now() + 1).toString(),
                sender: 'assistant',
                text: 'برای جلوگیری از ثبت اشتباه، ثبت چند تراکنش هم‌زمان از این پنجره پشتیبانی نمی‌شود. لطفاً هر تراکنش را جداگانه ارسال کنید.',
                time: 'هم‌اکنون',
              },
            ]);
          }
        } else if (result.action) {
          setPendingDraft(null);
          setPendingAction(result.action);
          setChatMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'assistant',
              text: result.conversational_reply || result.action?.description || 'پیش‌نویس عملیات آماده تأیید شماست.',
              time: 'هم‌اکنون',
            },
          ]);
        } else {
          setChatMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'assistant',
              text: result.conversational_reply || 'در صورت نیاز به ثبت تراکنش یا سوال مالی در خدمتم.',
              time: 'هم‌اکنون',
            },
          ]);
        }
      })
      .catch((err) => {
        console.error('AI error:', err);
        setChatMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'assistant',
            text: err?.message || 'خطا در برقراری ارتباط با هوش مصنوعی چندبوم',
            time: 'هم‌اکنون',
          },
        ]);
      })
      .finally(() => {
        setIsTyping(false);
      });
  };

  const handleVoiceInput = () => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    if (!hasAIAccess) {
      if (openSubscriptionModal) openSubscriptionModal();
      else setActiveTab('subscription');
      return;
    }

    const browser = window as any;
    const SpeechRecognition = browser.SpeechRecognition || browser.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setChatMessages((prev) => [...prev, {
        id: `${Date.now()}`,
        sender: 'assistant',
        text: 'مرورگر شما از تبدیل گفتار به متن پشتیبانی نمی‌کند. لطفاً از نسخه به‌روز Chrome یا Edge استفاده کنید.',
        time: 'هم‌اکنون',
      }]);
      return;
    }

    if (speechRecognitionRef.current && isListening) {
      speechRecognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'fa-IR';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = String(event.results?.[0]?.[0]?.transcript || '').trim();
      if (transcript) {
        setAiInput((previous) => `${previous.trim()}${previous.trim() ? ' ' : ''}${transcript}`);
      }
    };
    recognition.onerror = (event: any) => {
      setIsListening(false);
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        setChatMessages((prev) => [...prev, {
          id: `${Date.now()}`,
          sender: 'assistant',
          text: event.error === 'not-allowed'
            ? 'دسترسی میکروفون مسدود شده است. اجازه استفاده از میکروفون را در تنظیمات مرورگر فعال کنید.'
            : 'تشخیص صدا با مشکل مواجه شد. لطفاً دوباره تلاش کنید.',
          time: 'هم‌اکنون',
        }]);
      }
    };
    recognition.onend = () => {
      setIsListening(false);
      speechRecognitionRef.current = null;
    };

    speechRecognitionRef.current = recognition;
    try {
      recognition.start();
    } catch (error) {
      setIsListening(false);
      speechRecognitionRef.current = null;
      console.error('Voice input error:', error);
    }
  };

  React.useEffect(() => {
    return () => {
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.abort();
        speechRecognitionRef.current = null;
      }
    };
  }, []);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendPrompt(aiInput);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200 font-cairo">
      {/* Welcome & Predictive Alert Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
        <div className="flex items-center gap-3">
          <ChandAsset name="dashboard" size={44} className="shrink-0 drop-shadow-md" />
          <h2 className="font-cairo text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            سلام، {user.full_name} خوش آمدید 👋
          </h2>
        </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            خلاصه وضعیت مالی و فعالیت‌های اخیر شما در سامانه چندبوم در یک نگاه
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenBankSmsModal && (
            <button
              onClick={onOpenBankSmsModal}
              title="ثبت خودکار تراکنش با پیست کردن پیامک بانکی یا فیش"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-[#132A22] text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/60 hover:bg-emerald-100 font-cairo font-bold text-xs transition cursor-pointer shadow-xs"
            >
              <ChandIcon name="card" className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>پردازش پیامک بانکی</span>
            </button>
          )}

          {onOpenDailyQuestsModal && (
            <button
              onClick={onOpenDailyQuestsModal}
              title="مشاهده تقویم و چالش ۳۰ روزه مدیریت پول"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-[#0F221C] text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-800 hover:bg-emerald-100 font-cairo font-bold text-xs transition cursor-pointer shadow-xs"
            >
              <ChandIcon name="quest" className="w-4 h-4 text-emerald-500" />
              <span>چالش ۳۰ روزه</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('dong')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#0F1512] text-zinc-700 dark:text-zinc-300 border border-[#E2E8E4] dark:border-[#1A2621] hover:bg-zinc-50 dark:hover:bg-[#16221D] font-cairo font-bold text-xs transition cursor-pointer shadow-xs"
          >
            <ChandIcon name="users" className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span>محاسبه دنگ</span>
          </button>

          <button
            onClick={onOpenTransactionModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-cairo font-bold text-xs sm:text-sm shadow-xs transition cursor-pointer"
          >
            <ChandIcon name="add" className="w-4 h-4" />
            <span>ثبت تراکنش سریع</span>
          </button>
        </div>
      </div>

      {/* Metrics Row (3 Main Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Metric 1: Total Balance */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1512] border border-[#E2E8E4] dark:border-[#1A2621] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500">موجودی خالص حساب</span>
            <div className="p-2 rounded-xl text-emerald-800 dark:text-emerald-300">
              <ChandIcon name="wallet" className="w-4 h-4" />
            </div>
          </div>
          <div
            className={`font-cairo text-2xl sm:text-3xl font-black ${
              metrics.balance >= 0
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {formatToman(metrics.balance)}
          </div>
          <div className="text-[11px] text-zinc-400">
            تراز کل دریافتی‌ها منهای پرداختی‌ها
          </div>
        </div>

        {/* Metric 2: Monthly Income */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1512] border border-[#E2E8E4] dark:border-[#1A2621] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500">درآمدهای ثبت‌شده ماه</span>
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-[#13251D] dark:text-emerald-300">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="font-cairo text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
            {formatToman(metrics.totalIncome)}
          </div>
          <div className="text-[11px] text-zinc-400">حقوق، سود بانکی و واریزی‌ها</div>
        </div>

        {/* Metric 3: Monthly Expense & Budget Cap */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1512] border border-[#E2E8E4] dark:border-[#1A2621] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500">هزینه‌ها و سقف بودجه</span>
            <div className="p-2 rounded-xl bg-zinc-50 text-zinc-700 dark:bg-[#1D1D1D] dark:text-zinc-300">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div className="font-cairo text-2xl sm:text-3xl font-black text-zinc-600 dark:text-zinc-400">
            {formatToman(metrics.totalExpense)}
          </div>
          <div className="space-y-1">
            <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  budgetUsagePercent > 85
                    ? 'bg-zinc-600'
                    : budgetUsagePercent > 65
                    ? 'bg-emerald-500'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${budgetUsagePercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-zinc-400">
              <span>مصرف بودجه: {toPersianDigits(budgetUsagePercent)}٪</span>
              <span>سقف: {formatToman(user.monthly_budget_cap)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2 Column Section: AI Chatbot Assistant + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): AI Financial Assistant Chatbot */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0F1512] rounded-3xl border border-[#E2E8E4] dark:border-[#1A2621] shadow-xs flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#E2E8E4] dark:border-[#1A2621] bg-zinc-50/50 dark:bg-[#121A16] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 flex items-center justify-center shrink-0">
                <ChandMascot size={20} />
              </div>
              <div>
                <h3 className="font-cairo text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span>دستیار هوشمند چندبوم</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold border border-emerald-300 dark:border-emerald-800">
                    دستیار اختصاصی مالی
                  </span>
                </h3>
                <p className="text-[11px] text-zinc-400">
                  ثبت خودکار تراکنش‌ها، تحلیل ۳ ماه آینده و نظارت بر سقف بودجه
                </p>
              </div>
            </div>

            {!hasAIAccess && (
              <button
                onClick={() => (openSubscriptionModal ? openSubscriptionModal() : setActiveTab('subscription'))}
                className="text-[11px] font-cairo font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer flex items-center gap-1"
              >
                <ChandIcon name="vip-crown" className="w-3.5 h-3.5" />
                <span>ارتقا به پلن برنزی یا طلایی</span>
              </button>
            )}
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 p-4 space-y-3.5 overflow-y-auto max-h-[300px]">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 text-xs leading-relaxed ${
                  msg.sender === 'assistant' ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                    msg.sender === 'assistant'
                      ? 'bg-transparent'
                      : 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-zinc-900'
                  }`}
                >
                  {msg.sender === 'assistant' ? <ChandMascot size={18} /> : <ChandIcon name="user" className="w-3.5 h-3.5" />}
                </div>

                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl ${
                    msg.sender === 'assistant'
                      ? 'bg-zinc-100 dark:bg-[#15231C] text-zinc-900 dark:text-zinc-100 rounded-tr-xs'
                      : 'bg-emerald-700 text-white rounded-tl-xs shadow-xs'
                  }`}
                >
                  <p className="whitespace-pre-line font-cairo">{msg.text}</p>
                  <span
                    className={`block text-[9px] mt-1 text-left ${
                      msg.sender === 'assistant' ? 'text-zinc-400' : 'text-emerald-200'
                    }`}
                  >
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce delay-200" />
                <span>دستیار هوشمند چندبوم در حال پردازش است...</span>
              </div>
            )}

            {/* Smart Interactive Draft Confirmation Card (Editable) */}
            {pendingDraft && (
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-[#16251E] border-2 border-emerald-400/80 shadow-md space-y-3 animate-in fade-in zoom-in-95 font-cairo text-right">
                <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/40 pb-2">
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                    <ChandMascot size={20} />
                    <span>پیش‌نویس تراکنش هوشمند (قابل ویرایش پیش از ثبت)</span>
                  </div>
                  <div className="inline-flex rounded-lg bg-zinc-200/70 dark:bg-[#0E1713] p-0.5 text-[10px] font-bold">
                    <button
                      type="button"
                      onClick={() =>
                        setPendingDraft({
                          ...pendingDraft,
                          type: 'expense',
                          category: EXPENSE_CATEGORIES.includes(pendingDraft.category)
                            ? pendingDraft.category
                            : 'خوراک و غذا',
                        })
                      }
                      className={`px-2 py-0.5 rounded-md cursor-pointer transition ${
                        pendingDraft.type === 'expense'
                          ? 'bg-rose-600 text-white'
                          : 'text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      هزینه
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPendingDraft({
                          ...pendingDraft,
                          type: 'income',
                          category: INCOME_CATEGORIES.includes(pendingDraft.category)
                            ? pendingDraft.category
                            : 'حقوق و دستمزد',
                        })
                      }
                      className={`px-2 py-0.5 rounded-md cursor-pointer transition ${
                        pendingDraft.type === 'income'
                          ? 'bg-emerald-600 text-white'
                          : 'text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      درآمد
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <label className="text-zinc-500 text-[10px] block mb-1">شرح تراکنش:</label>
                    <input
                      type="text"
                      value={pendingDraft.clean_title}
                      onChange={(e) => setPendingDraft({ ...pendingDraft, clean_title: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0E1713] border border-zinc-300 dark:border-emerald-700/60 text-xs text-zinc-900 dark:text-white outline-none focus:ring-1 focus:ring-emerald-500 font-cairo"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-500 text-[10px] block mb-1">مبلغ (تومان):</label>
                    <input
                      type="number"
                      min={1}
                      value={pendingDraft.amount}
                      onChange={(e) => setPendingDraft({ ...pendingDraft, amount: Number(e.target.value) || 0 })}
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0E1713] border border-zinc-300 dark:border-emerald-700/60 text-xs text-emerald-700 dark:text-emerald-400 font-bold font-mono outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
                    دسته‌بندی تراکنش:
                  </label>
                  <select
                    value={pendingDraft.category}
                    onChange={(e) =>
                      setPendingDraft({
                        ...pendingDraft,
                        category: e.target.value as TransactionCategory,
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-[#0E1713] border border-zinc-300 dark:border-emerald-700/60 text-xs text-zinc-900 dark:text-white outline-none focus:ring-1 focus:ring-emerald-500 font-cairo"
                  >
                    {(pendingDraft.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleConfirmDraft}
                    className="flex-1 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                  >
                    <ChandIcon name="check-circle" className="w-3.5 h-3.5" />
                    <span>تایید و ثبت نهایی در تراکنش‌ها</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDraft(null)}
                    className="px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-[#1E2C25] text-zinc-600 dark:text-zinc-300 font-bold text-xs transition cursor-pointer"
                  >
                    انصراف
                  </button>
                </div>
              </div>
            )}

            {/* Pending Non-Transaction Action Card (Goal / Reminder / Dong Group / Deng Expense) */}
            {pendingAction && (
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-[#16251E] border-2 border-emerald-400/80 shadow-md space-y-2.5 animate-in fade-in zoom-in-95 font-cairo text-right">
                <div className="flex items-center justify-between border-b border-emerald-200 dark:border-emerald-800/40 pb-2">
                  <div className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                    <ChandMascot size={20} />
                    <span>پیشنهاد اقدام هوشمند</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-400/20 text-emerald-800 dark:text-emerald-300 border border-emerald-400/40">
                    نیازمند تأیید شما
                  </span>
                </div>
                <p className="text-xs text-zinc-800 dark:text-zinc-200 font-bold leading-relaxed">
                  {pendingAction.description}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={isExecutingAction}
                    onClick={handleConfirmPendingAction}
                    className="flex-1 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold text-xs transition cursor-pointer flex items-center justify-center gap-1 shadow-xs"
                  >
                    <ChandIcon name="check-circle" className="w-3.5 h-3.5" />
                    <span>{isExecutingAction ? 'در حال ثبت...' : 'تأیید و ثبت نهایی'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isExecutingAction}
                    onClick={() => setPendingAction(null)}
                    className="px-3.5 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-[#1E2C25] text-zinc-600 dark:text-zinc-300 font-bold text-xs transition cursor-pointer"
                  >
                    انصراف
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts Chips */}
          <div className="px-3 py-2 bg-zinc-50/70 dark:bg-[#101814] border-t border-[#E2E8E4] dark:border-[#1A2621] flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
            <span className="text-zinc-400 shrink-0 font-cairo">پیشنهاد سریع:</span>
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendPrompt(prompt)}
                className="shrink-0 px-2.5 py-1 rounded-xl bg-white dark:bg-[#16221D] border border-[#E2E8E4] dark:border-[#1F2F28] hover:border-emerald-400 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Chat Form or Pro Paywall Lock */}
          {!isAuthenticated ? (
            <div className="p-3.5 border-t border-emerald-300/40 bg-gradient-to-r from-emerald-500/10 via-emerald-600/15 to-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
              <div className="flex items-center gap-2">
                <ChandIcon name="key" className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-xs text-emerald-950 dark:text-emerald-200 font-cairo font-bold">
                  هوش مصنوعی فقط برای کسانی که اشتراک پرو دارند فعال می‌شود. لطفاً ابتدا وارد حساب کاربری خود شوید.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="shrink-0 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-cairo font-bold text-xs transition cursor-pointer shadow-md flex items-center gap-1.5"
              >
                <span>ورود به حساب / ثبت‌نام</span>
              </button>
            </div>
          ) : !hasAIAccess ? (
            <div className="p-3.5 border-t border-emerald-300/40 bg-gradient-to-r from-emerald-500/10 via-emerald-600/15 to-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
              <div className="flex items-center gap-2">
                <ChandIcon name="key" className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-xs text-emerald-950 dark:text-emerald-200 font-cairo font-bold">
                  طرح پایه (رایگان) فاقد هوش مصنوعی است. برای استفاده، حساب خود را به برنزی یا پرو ارتقا دهید.
                </span>
              </div>
              <button
                type="button"
                onClick={() => (openSubscriptionModal ? openSubscriptionModal() : setActiveTab('subscription'))}
                className="shrink-0 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-zinc-950 font-cairo font-bold text-xs transition cursor-pointer shadow-md flex items-center gap-1.5"
              >
                <ChandIcon name="vip-crown" className="w-3.5 h-3.5" />
                <span>مشاهده پلن‌ها و فعال‌سازی هوش مصنوعی</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleChatSubmit}
              className="p-3 border-t border-[#E2E8E4] dark:border-[#1A2621] bg-white dark:bg-[#0E1511] flex items-center gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="پیام مالی خود را بنویسید (مثلاً: ثبت کن ۷۰ تومن بنزین)..."
                className="flex-1 px-4 py-2.5 bg-zinc-50 dark:bg-[#141E1A] border border-[#E2E8E4] dark:border-[#1F2E27] rounded-xl text-xs sm:text-sm text-zinc-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-600 font-cairo"
              />
              <button
                type="button"
                onClick={handleVoiceInput}
                title={isListening ? 'توقف ضبط صدا' : 'گفتن پیام با میکروفون'}
                aria-label={isListening ? 'توقف ضبط صدا' : 'شروع ورودی صوتی'}
                aria-pressed={isListening}
                className={`relative shrink-0 p-2.5 rounded-xl border transition flex items-center justify-center cursor-pointer ${
                  isListening
                    ? 'border-emerald-400 bg-emerald-600 text-white animate-pulse'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-[#15231C] dark:border-[#294536] dark:text-emerald-300'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <ChandIcon name="mic" className="w-4 h-4" />
                )}
              </button>
              <button
                type="submit"
                disabled={!aiInput.trim() || isTyping}
                className="p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-cairo font-bold transition flex items-center justify-center cursor-pointer disabled:opacity-50"
              >
                <ChandIcon name="send" className="w-4 h-4 rotate-180" />
              </button>
            </form>
          )}
        </div>

        {/* Right Column (5 cols): Recent Transactions */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F1512] rounded-3xl border border-[#E2E8E4] dark:border-[#1A2621] shadow-xs p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8E4] dark:border-[#1A2621]">
              <h3 className="font-cairo text-base font-bold text-zinc-900 dark:text-zinc-100">
                آخرین تراکنش‌ها
              </h3>
              <button
                onClick={() => setActiveTab('transactions')}
                className="text-xs font-cairo font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                مشاهده همه
              </button>
            </div>

            <div className="divide-y divide-zinc-100 dark:divide-[#1A2621]/60 mt-2">
              {recentTransactions.length === 0 ? (
                <EmptyState
                  icon={<ChandIcon name="wallet" className="w-6 h-6 text-emerald-600" />}
                  title="هنوز هیچ تراکنشی ثبت نشده است"
                  description="برای شروع ثبت حسابداری و تحلیل هوشمند بودجه، اولین تراکنش خود را ثبت کنید."
                  actionLabel="ثبت اولین تراکنش"
                  onAction={onOpenTransactionModal}
                  className="py-6 border-0 shadow-none bg-transparent"
                />
              ) : (
                recentTransactions.map((tx) => (
                  <div key={tx.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-cairo font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 truncate">
                        {tx.description}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mt-0.5">
                        <span>{tx.category}</span>
                        <span>•</span>
                        <span>{formatShamsiDate(tx.date)}</span>
                      </div>
                    </div>

                    <span
                      className={`font-cairo font-bold text-xs sm:text-sm shrink-0 ${
                        tx.type === 'income'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-zinc-900 dark:text-white'
                      }`}
                    >
                      {tx.type === 'income' ? '+ ' : '- '}
                      {formatToman(tx.amount)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={onOpenTransactionModal}
            className="w-full py-2.5 rounded-xl border border-dashed border-emerald-600/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-[#13221A] text-xs font-cairo font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ChandIcon name="add" className="w-4 h-4" />
            <span>ثبت تراکنش تازه</span>
          </button>
        </div>
      </div>
    </div>
  );
};
