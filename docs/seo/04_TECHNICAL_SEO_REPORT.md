# گزارش سئو فنی (Technical SEO Report) — چندبوم

## ۱. پیش‌رندر کامل HTML برای تمام مسیرهای ایندکس‌پذیر
اسکریپت `scripts/generate-seo.mjs` به‌روزرسانی شد تا هنگام اجرا پس از `vite build` برای **۳۴ مسیر عمومی** (`۸` صفحه اصلی/اطلاعاتی + `۶` صفحه راه‌حل تجاری + `۲۰` مقاله آموزشی) یک فایل `dist/<route>/index.html` اختصاصی تولید کند:
- دارای `<title>` و `<meta name="description">` یکتا و بهینه‌شده برای زبان فارسی.
- دارای `<link rel="canonical" href="https://chandboom.ir/..." />` بدون تداخل یا تکرار.
- دارای تگ‌های کامل `Open Graph` (`og:type`, `og:url`, `og:title`, `og:description`, `og:image`, `og:image:alt`, `og:image:width`, `og:image:height`) و `Twitter Card` (`summary_large_image`).
- دارای بدنه HTML معنایی کامل داخل `<div id="root">` (شامل ناوبری سراسری، `<h1>`، تیترهای `<h2>`، جدول‌های مقایسه، سوالات متداول و لینک‌های داخلی) تا ربات‌های بدون جاوااسکریپت و موتورهای پاسخ هوش مصنوعی (AI Search) بدون نیاز به اجرای JS به محتوای واقعی دسترسی داشته باشند.

## ۲. هم‌گام‌سازی متادیتای کلاینت در ناوبری SPA (`SEOHead.tsx` و `LandingPage.tsx`)
- کامپوننت `LandingPage.tsx` اکنون مستقیماً `<SEOHead canonicalPath="/" ... />` را با کل گراف Schema.org صفحه اصلی رندر می‌کند. بدین ترتیب، بازگشت کاربر یا ربات از مسیرهایی مثل `/features` یا `/articles` به صفحه `/` تمام تگ‌های `<title>`، `<meta>`، `canonical` و `JSON-LD` صفحه اصلی را فوراً بازنشانی می‌کند.
- پشتیبانی از `?tab=...` در `src/App.tsx` اضافه شد تا لینک‌های صفحات راه‌حل تجاری (مثلاً `/expense-tracker` -> `/?tab=transactions` یا `/group-expense-dong` -> `/?tab=dong`) کاربر را مستقیم به ابزار مرتبط در اپلیکیشن هدایت کنند.

## ۳. ساختار داده (Schema.org JSON-LD)
- **صفحه اصلی (`/`):** `WebSite` + `Organization` (با ایمیل رسمی `support@chandboom.ir`) + `FinancialService` + `SoftwareApplication`.
- **صفحه تعرفه (`/pricing`):** اسکیمای `SoftwareApplication` همراه با ۴ `Offer` دقیق به ریال (`IRR`): `0` (رایگان)، `500000` (برنزی)، `800000` (طلایی Pro)، `1500000` (VIP).
- **صفحه سوالات متداول (`/faq`):** اسکیمای کامل `FAQPage` هماهنگ با ۷ پرسش و پاسخ واقعی صفحه.
- **صفحات تجاری (`/expense-tracker`, `/budgeting`, `/personal-accounting`, `/ai-financial-assistant`, `/group-expense-dong`, `/savings-goals`):** گراف ترکیبی `WebPage` + `BreadcrumbList` + `SoftwareApplication` + `FAQPage`.
- **مقالات مجله (`/articles/:slug`):** گراف `BlogPosting` + `BreadcrumbList` + `FAQPage` (برای مقالات دارای بخش FAQ).

## ۴. نقشه سایت XML و نقشه تصاویر (`dist/sitemap.xml`)
- هر ۳۴ URL ایندکس‌پذیر در `sitemap.xml` ثبت شده‌اند.
- صفحه اصلی شامل ۸ تصویر معرفی از `src/data/marketingImages.json` است.
- هر صفحه راه‌حل تجاری شامل تصویر کاور ۱۶:۹ خود است.
- هر ۲۰ مقاله علاوه بر `coverImage`، تصاویر نموداری و آموزشی درون‌متنی (`type: "image"`) خود را نیز در `<image:image>` معرفی می‌کنند تا شانس نمایه‌شدن در Google Images افزایش یابد.

## ۵. تست خودکار یکپارچگی سئو (`tests/seoValidation.test.ts`)
- در اجرای `npm test` به‌صورت خودکار یکتایی اسلاگ‌ها، `seoTitle`ها و `description`ها در کل `articles.json` و `solutionPages.json` و وجود فیزیکی تمام فایل‌های `.jpg`, `.webp` و `-800.webp` در `public/` بررسی می‌شود.
