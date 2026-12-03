import React from 'react';
import { Link } from 'react-router-dom';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';
import { ArticleLinks } from '../components/ArticleLinks';
import { SOLUTION_PAGES } from '../data/solutionPages';
import {
  MessageSquareText,
  Bot,
  Users,
  Target,
  BellRing,
  FileSpreadsheet,
  BarChart3,
  Mic,
  ArrowLeft,
} from 'lucide-react';
import { ChandIcon } from '../components/icons/ChandIcon';

const FEATURES_LIST = [
  {
    icon: MessageSquareText,
    title: 'ثبت خودکار پیامک بانکی',
    description:
      'تشخیص هوشمند تراکنش‌های پیامکی بانک‌های شبکه شتاب؛ متن پیامک را وارد کنید تا مبلغ، دسته، تاریخ و نوع تراکنش پس از تایید شما ثبت شود.',
    tag: 'ثبت سریع',
    to: '/expense-tracker',
  },
  {
    icon: Bot,
    title: 'هوش مصنوعی مشاور و تحلیل بودجه',
    description:
      'پیش‌بینی روند مالی ۳ ماه آینده، بررسی خریدهای هیجانی و پاسخ به سوالات بودجه‌بندی به زبان فارسی بر اساس داده‌های واقعی حساب شما.',
    tag: 'دستیار هوشمند',
    to: '/ai-financial-assistant',
  },
  {
    icon: Users,
    title: 'محاسبه عادلانه دنگ گروهی',
    description:
      'تقسیم هزینه‌های سفر، رستوران و مخارج مشترک با الگوریتم کمینه‌سازی تعداد انتقال‌های تسویه و پشتیبانی از تقسیم آیتمی و خانوادگی.',
    tag: 'خرج گروهی',
    to: '/group-expense-dong',
  },
  {
    icon: BarChart3,
    title: 'نمودارهای تعاملی و تحلیل تصویری',
    description:
      'نمودارهای مقایسه درآمد در برابر هزینه، روند مخارج روزانه و تفکیک سهم هر دسته‌بندی برای پایش بودجه ماهانه.',
    tag: 'تحلیل و بودجه',
    to: '/budgeting',
  },
  {
    icon: Target,
    title: 'اهداف مالی و برنامه‌ریزی پس‌انداز',
    description:
      'تعریف صندوق‌های هدفمند مثل صندوق اضطراری یا خرید تجهیزات و پیگیری پیشرفت پله‌به‌پله با واریزهای مرحله‌ای.',
    tag: 'پس‌انداز',
    to: '/savings-goals',
  },
  {
    icon: BellRing,
    title: 'یادآور سررسید اقساط و قبوض',
    description:
      'ثبت سررسید چک‌های صیادی، اقساط بانکی، قبوض و شارژ ساختمان برای جلوگیری از فراموشی و جریمه دیرکرد.',
    tag: 'یادآور مالی',
    to: '/savings-goals',
  },
  {
    icon: Mic,
    title: 'ثبت صوتی تراکنش با گفتار فارسی',
    description:
      'با بیان جمله محاوره‌ای مثل «خرید میوه ۲۵۰ هزار تومن»، متن گفتار در مرورگر استخراج و پس از تایید شما ثبت می‌شود.',
    tag: 'ورودی صوتی',
    to: '/expense-tracker',
  },
  {
    icon: FileSpreadsheet,
    title: 'خروجی اکسل حرفه‌ای با فرمت ارزی',
    description:
      'دریافت گزارش تراکنش‌ها در قالب فایل اکسل چندبرگی با فرمت تومانی، تاریخ شمسی و شیت خلاصه مدیریتی.',
    tag: 'حسابداری',
    to: '/personal-accounting',
  },
];

export const FeaturesPage: React.FC = () => {
  return (
    <SEOLayout>
      <SEOHead
        title="امکانات مدیریت مالی شخصی | چندبوم"
        description="ثبت تراکنش با صدا و پیامک بانکی، بودجه‌بندی هوشمند، یادآور اقساط و چک، محاسبه دنگ، اهداف مالی و دستیار هوش مصنوعی چندبوم."
        canonicalPath="/features"
      />

      <div className="space-y-12 animate-in fade-in duration-200">
        <header className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            ابزارهای مدرن حسابداری و مدیریت مالی شخصی
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white leading-tight">
            تمام ابزارهای مورد نیاز برای کنترل دخل‌وخرج در یک سامانه تحت وب
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            امکاناتی که به شما کمک می‌کنند بدون نیاز به دانش پیچیده حسابداری، درآمدها، هزینه‌ها، بودجه و دنگ‌های گروهی را منظم مدیریت کنید.
          </p>
        </header>

        <section aria-labelledby="solutions-hub-heading" className="space-y-4">
          <h2 id="solutions-hub-heading" className="text-lg font-black text-zinc-900 dark:text-white">
            راهنمای تخصصی هر بخش در چندبوم
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOLUTION_PAGES.map((sol) => (
              <Link
                key={sol.slug}
                to={sol.path}
                className="p-5 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] hover:border-emerald-500/60 transition flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    {sol.primaryKeyword}
                  </span>
                  <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                    {sol.navLabel}
                  </h3>
                  <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {sol.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                  مشاهده جزئیات <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FEATURES_LIST.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] hover:border-emerald-500/40 transition space-y-3 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-105 transition">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold">
                      {feat.tag}
                    </span>
                  </div>

                  <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                    {feat.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <Link
                  to={feat.to}
                  className="pt-2 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  توضیحات کامل این بخش ←
                </Link>
              </div>
            );
          })}
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-emerald-900 to-zinc-900 text-white text-center space-y-4 shadow-xl">
          <h2 className="text-lg sm:text-2xl font-black">
            آماده‌اید دخل‌وخرج خود را منظم کنید؟
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-md mx-auto leading-relaxed">
            بدون نیاز به نصب اپلیکیشن، با حساب رایگان وارد چندبوم شوید و ثبت هزینه‌ها، دنگ‌ها و اهداف مالی را شروع کنید.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
            >
              <span>ورود و شروع رایگان</span>
              <ChandIcon name="arrow-right" className="w-4 h-4" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/25 text-white hover:bg-white/10 font-bold text-xs sm:text-sm transition"
            >
              مقایسه تعرفه‌ها
            </Link>
          </div>
        </div>

        <ArticleLinks />
      </div>
    </SEOLayout>
  );
};
