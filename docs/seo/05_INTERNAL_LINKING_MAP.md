# نقشه لینک‌سازی داخلی (Internal Linking Map) — چندبوم

## ۱. ساختار سلسله‌مراتبی Hub & Spoke

1. **صفحه اصلی (`/`):**
   - منوی بالا: لینک مستقیم به `/features`، `/pricing`، `/group-expense-dong`، `/ai-financial-assistant`، `/articles`، `/faq`.
   - بخش میانی «راهکارهای تخصصی مدیریت مالی شخصی در چندبوم»: ۶ کارت با انکر تکست کلمه کلیدی دقیق متصل به `/expense-tracker`، `/budgeting`، `/personal-accounting`، `/ai-financial-assistant`، `/group-expense-dong` و `/savings-goals`.
   - بخش دنگ گروهی: دکمه اقدام مستقیم + لینک متنی به `/group-expense-dong`.
   - بخش مجله: ۳ مقاله منتخب + لینک `/articles`.
   - فوتر سراسری: لینک به هر ۶ صفحه راه‌حل تجاری + صفحات معرفی، تعرفه، مجله، سوالات متداول، درباره ما، تماس با ما و `/privacy`.

2. **ناوبری مشترک صفحات عمومی (`SEOLayout.tsx`):**
   - هدر واحد تک‌ردیفه با لینک به `/features`، `/pricing`، `/articles`، `/faq`، `/about`، `/contact` و دکمه بازگشت به داشبورد `/`.
   - فوتر با ۲ ستون ناوبری کامل شامل هر ۶ صفحه راه‌حل تجاری، مجله، سوالات متداول و `/privacy`.

3. **صفحات راه‌حل تجاری (`SolutionLandingPage.tsx`):**
   - بردکرامب (`BreadcrumbList`): `/` ← `/features` ← `<نام راه‌حل>`.
   - باکس «مقالات آموزشی مرتبط»: ۳ مقاله از همان کلاستر موضوعی.
   - باکس «سایر راهکارهای چندبوم»: ۳ صفحه راه‌حل هم‌خانواده.
   - دکمه اقدام اصلی: لینک به ابزار دقیق در اپلیکیشن (`/?tab=transactions`, `/?tab=analytics`, `/?tab=dashboard`, `/?tab=ai-assistant`, `/?tab=dong`, `/?tab=goals`).

4. **مقالات آموزشی (`ArticlePage.tsx`):**
   - نگاشت موضوعی (`SLUG_TO_SOLUTION` و `CATEGORY_TO_SOLUTION`): هر مقاله در پایان متن به‌طور هوشمند به صفحه راه‌حل تجاری متناظر خود (مثلاً مقاله دنگ به `/group-expense-dong`، مقاله پیامک بانکی به `/expense-tracker`، مقاله بودجه‌بندی به `/budgeting`، مقاله اهداف به `/savings-goals`) + `/features` لینک می‌دهد.
   - بخش «مطالب مرتبط»: ۳ مقاله هم‌دسته در پایین صفحه.
