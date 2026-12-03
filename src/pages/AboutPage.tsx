import React from 'react';
import { Link } from 'react-router-dom';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';
import { ChandIcon } from '../components/icons/ChandIcon';

export const AboutPage: React.FC = () => {
  return (
    <SEOLayout>
      <SEOHead
        title="درباره چندبوم | تیم، ماموریت و استانداردهای محتوا"
        description="چندبوم چیست، چرا ساخته شد، استانداردهای تحریریه مالی ما چیست و چطور به کاربران کمک می‌کنیم کنترل مالی شخصی خود را در دست بگیرند."
        canonicalPath="/about"
      />

      <div className="space-y-12 animate-in fade-in duration-200">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            رسالت و داستان چندبوم
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white leading-tight">
            ما مسیر دستیابی به انضباط و شفافیت مالی شخصی را ساده‌تر می‌کنیم
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            «چندبوم» با هدف پر کردن خلاء میان ابزارهای پیچیده حسابداری سنتی و نیازهای روزمره کاربران ایرانی ساخته شد؛
            سامانه‌ای تحت وب و فارسی که ساختار پیامک‌های بانکی شتاب، تقویم شمسی، واحد تومان و تقسیم دنگ‌های گروهی را بومی‌سازی کرده است.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ChandIcon name="shield" className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
              حریم خصوصی در اولویت اول
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              ما هیچ‌گاه رمز کارت، رمز اینترنت‌بانک یا دسترسی مستقیم بانکی از شما نمی‌خواهیم. داده‌های مالی کاربران فقط برای حساب شخصی خودشان ذخیره و پردازش می‌شود.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ChandIcon name="lightbulb" className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
              سادگی و قدرت هوش مصنوعی
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              با ورودی صوتی فارسی، استخراج متن پیامک بانکی و دستیار هوشمند، ثبت و دسته‌بندی تراکنش‌ها با تایید خود کاربر در چند ثانیه انجام می‌شود.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-2xl text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ChandIcon name="heart" className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
              بومی‌سازی اصیل ایرانی
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              پشتیبانی بومی از تقویم خورشیدی، واحد تومان، تقسیم عادلانه دنگ سفر و خانواده و خروجی اکسل مرتب‌سازی‌شده.
            </p>
          </div>
        </div>

        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
            چرا نام «چندبوم»؟
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            در هنر و نقاشی، «بوم» صفحه‌ای برای به تصویر کشیدن ایده‌هاست. در زندگی اقتصادی نیز هر فرد چند بوم هم‌زمان دارد: دخل‌وخرج روزانه، بودجه ماهانه، اهداف پس‌انداز، اقساط و دنگ‌های گروهی. «چندبوم» همه این بوم‌ها را در یک سامانه واحد و قابل بررسی کنار هم قرار می‌دهد.
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white">
            استانداردهای تحریریه و شفافیت محتوای مجله چندبوم
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-7 list-disc pr-5">
            <li>
              تمام مقالات منتشرشده در <Link to="/articles" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">مجله چندبوم</Link> توسط تیم تحریریه چندبوم تدوین و با تاریخ انتشار و به‌روزرسانی مشخص منتشر می‌شوند.
            </li>
            <li>
              در مثال‌ها و جدول‌های آموزشی، محاسبات عددی به‌صورت شفاف شرح داده می‌شوند و از ادعاهای تضمین‌شده درباره سرمایه‌گذاری یا سود قطعی پرهیز می‌گردد.
            </li>
            <li>
              محتوای مجله و پاسخ‌های دستیار هوشمند جنبه آموزشی و کمک به مدیریت بودجه دارند و جایگزین مشاوره مالیاتی، حقوقی یا سرمایه‌گذاری رسمی نیستند.
            </li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
            <Link to="/privacy" className="text-emerald-700 dark:text-emerald-400 hover:underline">سیاست حریم خصوصی و امنیت داده‌ها ←</Link>
            <Link to="/features" className="text-emerald-700 dark:text-emerald-400 hover:underline">مشاهده تمام امکانات سامانه ←</Link>
          </div>
        </section>
      </div>
    </SEOLayout>
  );
};
