import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, FileText, AlertCircle } from 'lucide-react';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';

export const PrivacyPage: React.FC = () => {
  return (
    <SEOLayout>
      <SEOHead
        title="حریم خصوصی، امنیت داده‌ها و شرایط استفاده | چندبوم"
        description="سیاست حریم خصوصی، امنیت اطلاعات مالی، نحوه پردازش پیامک‌های بانکی و هوش مصنوعی و سلب مسئولیت محتوای آموزشی در سامانه چندبوم."
        canonicalPath="/privacy"
      />

      <div className="space-y-10 max-w-3xl mx-auto">
        <header className="space-y-3 text-right">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            شفافیت، حریم خصوصی و امنیت داده‌ها
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white leading-tight">
            حریم خصوصی، امنیت اطلاعات و شرایط استفاده از چندبوم
          </h1>
          <p className="text-sm leading-8 text-zinc-600 dark:text-zinc-300">
            چندبوم یک سامانه مدیریت مالی شخصی است که بدون درخواست رمز حساب بانکی و با حداقل داده‌های ضروری کار می‌کند. در این صفحه به‌صورت شفاف توضیح می‌دهیم اطلاعات شما چگونه نگهداری و پردازش می‌شوند.
          </p>
        </header>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-3">
          <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>۱. عدم دسترسی به رمزهای بانکی و حساب‌های شتاب</span>
          </h2>
          <p className="text-sm leading-8 text-zinc-600 dark:text-zinc-300">
            چندبوم هرگز رمز اول، رمز دوم (پویا یا ایستا)، شماره CVV2 یا نام کاربری همراه و اینترنت‌بانک شما را دریافت و ذخیره نمی‌کند. در ابزار ثبت پیامک بانکی نیز تنها متنی که خود کاربر به‌صورت داوطلبانه کپی و تایید می‌کند برای استخراج مبلغ و دسته‌بندی بررسی می‌شود.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-3">
          <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>۲. نگهداری داده‌ها، احراز هویت و کنترل دسترسی</span>
          </h2>
          <p className="text-sm leading-8 text-zinc-600 dark:text-zinc-300">
            اطلاعات تراکنش‌ها، اهداف مالی، یادآورها و گروه‌های دنگ هر کاربر روی زیرساخت ابری Supabase با کنترل دسترسی سطح سطر (Row-Level Security) ذخیره می‌شود تا هر کاربر فقط به داده‌های حساب کاربری خود و گروه‌هایی که عضو آن‌هاست دسترسی داشته باشد. ارتباط مرورگر با سرور تماماً از طریق پروتکل رمزنگاری‌شده HTTPS انجام می‌گیرد.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-3">
          <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>۳. داده‌های تحلیلی، کوکی‌ها و هوش مصنوعی</span>
          </h2>
          <p className="text-sm leading-8 text-zinc-600 dark:text-zinc-300">
            برای اندازه‌گیری بازدید صفحات (Google Analytics) تنها پس از پذیرش شما در بنر رضایت کوکی فعال‌سازی انجام می‌شود و مبالغ یا جزئیات تراکنش‌های مالی شما هرگز به سرویس تحلیل ترافیک ارسال نمی‌گردند. هنگام استفاده از دستیار هوش مصنوعی نیز بهتر است شماره کارت کامل، کد ملی یا اطلاعات هویتی حساس را در متن پرسش ننویسید.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-3">
          <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>۴. ماهیت آموزشی محتوا و سلب مسئولیت مالی</span>
          </h2>
          <p className="text-sm leading-8 text-zinc-600 dark:text-zinc-300">
            مقالات مجله چندبوم و خروجی‌های تحلیلی دستیار هوشمند صرفاً جنبه آموزشی و کمکی برای مدیریت بودجه و مخارج شخصی دارند و به هیچ عنوان جایگزین مشاوره حقوقی، مالیاتی یا سرمایه‌گذاری تخصصی نیستند. مسئولیت نهایی تصمیم‌های مالی بر عهده کاربر است.
          </p>
        </section>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8E4] dark:border-[#1E2E25] text-sm">
          <span className="text-zinc-600 dark:text-zinc-400">
            پرسشی درباره اطلاعات حساب خود دارید؟ از طریق <Link to="/contact" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">صفحه تماس و پشتیبانی</Link> پیام بفرستید.
          </span>
          <Link to="/about" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
            درباره چندبوم و استانداردهای محتوا ←
          </Link>
        </div>
      </div>
    </SEOLayout>
  );
};
