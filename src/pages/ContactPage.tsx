import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';
import { Mail } from 'lucide-react';
import { ChandIcon } from '../components/icons/ChandIcon';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg('لطفاً نام خود را با حداقل ۲ حرف وارد کنید.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('لطفاً یک آدرس ایمیل معتبر وارد کنید.');
      return;
    }
    if (cleanMessage.length < 10) {
      setErrorMsg('لطفاً پیام خود را کامل‌تر بنویسید (حداقل ۱۰ کاراکتر).');
      return;
    }

    setIsSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <SEOLayout>
      <SEOHead
        title="تماس با چندبوم | پشتیبانی و ارتباط با ما"
        description="راه‌های ارتباطی با تیم پشتیبانی چندبوم، ایمیل پشتیبانی support@chandboom.ir، ساعات پاسخگویی و ثبت تیکت درون‌سامانه‌ای."
        canonicalPath="/contact"
      />

      <div className="space-y-10 animate-in fade-in duration-200">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            مرکز ارتباط با کاربران چندبوم
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
            همواره آماده شنیدن سوالات و بازخوردهای شما هستیم
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            برای پیگیری وضعیت اشتراک یا حساب کاربری، بهترین راه ارسال ایمیل به پشتیبانی یا ثبت تیکت از داخل پنل کاربری است.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs space-y-4">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>اطلاعات تماس رسمی</span>
              </h2>

              <div className="space-y-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 dark:bg-[#131F19] border border-[#E2E8E4] dark:border-[#1F2E26]">
                  <span className="text-zinc-500">ایمیل پشتیبانی:</span>
                  <a href="mailto:support@chandboom.ir" className="font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline" dir="ltr">
                    support@chandboom.ir
                  </a>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 dark:bg-[#131F19] border border-[#E2E8E4] dark:border-[#1F2E26]">
                  <span className="text-zinc-500">ایمیل اداری و همکاری:</span>
                  <a href="mailto:info@chandboom.ir" className="font-mono font-bold text-zinc-700 dark:text-zinc-300 hover:underline" dir="ltr">
                    info@chandboom.ir
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs space-y-3">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <ChandIcon name="clock" className="w-4 h-4 text-emerald-500" />
                <span>ساعات کاری و ثبت تیکت حساب کاربری</span>
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                تیم پشتیبانی همه‌روزه از ساعت ۸:۰۰ تا ۲۲:۰۰ پیام‌ها و تیکت‌ها را بررسی می‌کند. اگر حساب کاربری فعال دارید، پس از ورود می‌توانید از بخش «پشتیبانی» داخل سامانه تیکت ثبت کنید تا سوابق پیگیری شما مستقیم ذخیره شود.
              </p>
              <Link to="/faq" className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                مرور سوالات متداول پیش از ارسال پیام ←
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs">
            <h2 className="text-base font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
              <ChandIcon name="sms" className="w-4 h-4 text-emerald-600" />
              <span>ارسال پیام یا پیش‌نویس ایمیل به پشتیبانی</span>
            </h2>

            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <ChandIcon name="check-circle" className="w-10 h-10 text-emerald-500 mx-auto" />
                <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  پیام شما آماده بررسی ثبت شد
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  برای دریافت پاسخ سریع‌تر روی حساب کاربری خود، می‌توانید از طریق <Link to="/" className="font-bold underline">بخش پشتیبانی داخل سامانه</Link> یا ارسال مستقیم به <span className="font-mono" dir="ltr">support@chandboom.ir</span> نیز با ما در ارتباط باشید.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  ارسال پیام جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <p role="alert" className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-bold">
                    {errorMsg}
                  </p>
                )}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    نام و نام‌خانوادگی
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً علی محمدی"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#14201A] border border-[#D5DDD7] dark:border-[#21352A] text-xs outline-none focus:border-emerald-500 text-zinc-900 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    آدرس ایمیل جهت پاسخ
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    dir="ltr"
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#14201A] border border-[#D5DDD7] dark:border-[#21352A] text-xs outline-none focus:border-emerald-500 text-zinc-900 dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                    متن پیام یا پرسش
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="پیام، نظر یا سوال خود را اینجا یادداشت کنید..."
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-[#14201A] border border-[#D5DDD7] dark:border-[#21352A] text-xs outline-none focus:border-emerald-500 text-zinc-900 dark:text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                >
                  <ChandIcon name="send" className="w-3.5 h-3.5" />
                  <span>ارسال پیام به پشتیبانی</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SEOLayout>
  );
};
