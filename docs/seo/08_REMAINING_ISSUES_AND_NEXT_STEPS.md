# مسائل باقی‌مانده و گام‌های عملی پس از استقرار (Remaining Issues & Next Steps)

## ۱. تنظیم میزبانی برای کد وضعیت واقعی HTTP 404 (خارج از کد منبع)
- در میزبانی GitHub Pages به دلیل مکانیزم SPA با `public/404.html`، آدرس‌های ناموجود ممکن است وضعیت HTTP 200 برگردانند (Soft 404).
- **اقدام پیشنهادی:** استقرار خروجی `dist/` روی **Cloudflare Pages** (یا Nginx/Vercel با ریدایرکت اختصاصی مسیرهای اپلیکیشن) انجام شود تا مسیرهای شناخته‌شده با فایل استاتیک و وضعیت `200` پاسخ داده شوند، هدرهای امنیتی `public/_headers` اعمال گردند و آدرس‌های اشتباه وضعیت واقعی `404` دریافت کنند.

## ۲. ثبت و بررسی در Google Search Console و پایش Core Web Vitals
- بلافاصله پس از استقرار دامنه `https://chandboom.ir/`:
  1. نقشه سایت `https://chandboom.ir/sitemap.xml` را در Google Search Console ثبت کنید.
  2. آدرس‌های ۶ صفحه تجاری جدید (`/expense-tracker`, `/budgeting`, `/personal-accounting`, `/ai-financial-assistant`, `/group-expense-dong`, `/savings-goals`) و `/privacy` را با ابزار URL Inspection بررسی و درخواست ایندکس دهید.
  3. گزارش Rich Results Test را برای `/pricing` (`Offer`)، `/faq` (`FAQPage`) و `/articles/group-expense-dong-guide` (`BlogPosting` + `FAQPage`) اجرا و تایید کنید.
  4. پس از ۲ تا ۴ هفته، کوئری‌های واقعی فارسی و معیارهای میدانی **LCP، INP و CLS** را از گزارش Experience کنسول جست‌وجو و Google PageSpeed Insights استخراج و جایگزین ستون `volume_source_note` در `02_KEYWORD_RESEARCH.csv` کنید.

## ۳. بهبود اندازه باندل جاوااسکریپت در آینده (Performance Optimization)
- در خروجی فعلی `vite build` هشدار اندازه چانک برای `dist/assets/index-*.js` (حدود `1.79 MB` غیرفشرده / `434 kB` gzip) ثبت می‌شود. برای بهینه‌سازی بیشتر سرعت بارگذاری اولیه موبایل (INP/LCP)، در مرحله بعد می‌توان صفحات عمومی سئو (`/features`, `/pricing`, `/faq`, `/articles`, `SolutionLandingPage`) را نیز با `React.lazy` از باندل داشبورد احراز هویت و نمودارها جدا کرد.

## ۴. بررسی قوانین ارسال فرم در صفحه تماس (`/contact`)
- در `src/pages/ContactPage.tsx` اعتبارسنجی فرم و هدایت شفاف به ایمیل رسمی `support@chandboom.ir` و بخش تیکت داخلی داشبورد برقرار است. در صورت نیاز به ذخیره پیام‌های کاربران غیراعضو، می‌توان در آینده یک Edge Function عمومی با محافظت ضداسپم (Turnstile / Rate Limit) اضافه کرد.
