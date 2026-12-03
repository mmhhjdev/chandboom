/**
 * Post-build SEO step for chandboom.ir (GitHub Pages / Cloudflare Pages, SPA).
 *
 * Crawlers and AI bots that do not run JavaScript see only index.html unless each route has
 * its own prerendered HTML document. This script generates real static HTML with unique
 * <title>, <meta description>, canonical, Open Graph, Twitter cards, JSON-LD, and full
 * semantic body content for:
 *  - Core site routes (/, /features, /pricing, /faq, /about, /contact, /privacy, /articles)
 *  - Commercial solution hubs (src/data/solutionPages.json)
 *  - Published journal articles (src/data/articles.json)
 *
 * It also generates dist/sitemap.xml from the exact same route registry and validates
 * uniqueness of slugs/titles/descriptions plus physical image asset existence in public/.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://chandboom.ir';
const SITE_NAME = 'چندبوم';
const root = process.cwd();
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');
const articlesPath = path.join(root, 'src/data/articles.json');
const solutionsPath = path.join(root, 'src/data/solutionPages.json');
const marketingPath = path.join(root, 'src/data/marketingImages.json');
const publicDir = path.join(root, 'public');
const DEFAULT_IMAGE = `${SITE}/chandboom-smart-personal-finance-hero.jpg`;
const STATIC_LASTMOD = '2026-12-03';

if (!fs.existsSync(indexPath)) throw new Error('dist/index.html missing: run vite build first.');
const template = fs.readFileSync(indexPath, 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Unexpected index.html shell.');

const rootGraphMatch = template.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/);
const rootGraphBlock = rootGraphMatch
  ? rootGraphMatch[0].replace('<script type="application/ld+json">', '<script type="application/ld+json" data-seo-static>')
  : '';

const esc = (v) => String(v ?? '')
  .replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const jsonLdBlock = (obj) =>
  `<script type="application/ld+json" data-seo-static>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const absImage = (p) => `${SITE}${p}`;
const fa = (v) => String(v).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const faDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Tehran' });
const formatDate = (iso) => faDate.format(new Date(`${iso}T12:00:00Z`));
const anchor = (i) => `section-${i + 1}`;

// ---------- Load & Validate Articles ----------
const allArticles = JSON.parse(fs.readFileSync(articlesPath, 'utf8'));
const articles = allArticles.filter((a) => a.status === 'published' && a.isIndexable);

const REQUIRED_ARTICLE = ['slug', 'title', 'seoTitle', 'description', 'keyword', 'keywords', 'category', 'publishedAt', 'updatedAt', 'sections', 'coverImage', 'coverWebp', 'coverWebp800', 'coverAlt', 'coverWidth', 'coverHeight'];
const seen = { slug: new Set(), seoTitle: new Set(), description: new Set() };

for (const a of articles) {
  for (const key of REQUIRED_ARTICLE) {
    const v = a[key];
    if (v === undefined || v === null || (Array.isArray(v) ? v.length === 0 : String(v).trim() === '')) {
      throw new Error(`Article "${a.slug ?? '?'}" is missing required field "${key}".`);
    }
  }
  if (!/^[a-z0-9-]+$/.test(a.slug)) throw new Error(`Article slug "${a.slug}" must be lowercase letters, digits and hyphens.`);
  for (const key of Object.keys(seen)) {
    if (seen[key].has(a[key])) throw new Error(`Duplicate ${key} in article "${a.slug}": "${a[key]}".`);
    seen[key].add(a[key]);
  }
  for (const file of [a.coverImage, a.coverWebp, a.coverWebp800]) {
    if (!fs.existsSync(path.join(publicDir, file))) throw new Error(`Article "${a.slug}": image file public${file} is missing.`);
  }
  for (const s of a.sections) {
    for (const b of s.blocks) {
      if (b.type === 'image') {
        for (const file of [b.src, b.webp, b.webp800]) {
          if (!fs.existsSync(path.join(publicDir, file))) throw new Error(`Article "${a.slug}": inline image public${file} is missing.`);
        }
      }
    }
  }
  if (a.coverAlt.length > 125) console.warn(`SEO: coverAlt of "${a.slug}" is ${a.coverAlt.length} chars (recommended <= 125).`);
  if (a.description.length > 170) console.warn(`SEO: description of "${a.slug}" is ${a.description.length} chars (recommended <= 160).`);
  if (a.seoTitle.length > 65) console.warn(`SEO: seoTitle of "${a.slug}" is ${a.seoTitle.length} chars (recommended <= 60).`);
}

// ---------- Load & Validate Commercial Solution Hubs ----------
const solutions = JSON.parse(fs.readFileSync(solutionsPath, 'utf8'));
for (const s of solutions) {
  for (const key of ['slug', 'path', 'navLabel', 'primaryKeyword', 'seoTitle', 'description', 'h1', 'lead', 'image', 'webp', 'webp800', 'imageAlt']) {
    if (!s[key] || String(s[key]).trim() === '') throw new Error(`Solution "${s.slug ?? '?'}" missing field "${key}".`);
  }
  if (seen.seoTitle.has(s.seoTitle)) throw new Error(`Duplicate seoTitle with solution "${s.slug}".`);
  if (seen.description.has(s.description)) throw new Error(`Duplicate description with solution "${s.slug}".`);
  seen.seoTitle.add(s.seoTitle);
  seen.description.add(s.description);
  for (const file of [s.image, s.webp, s.webp800]) {
    if (!fs.existsSync(path.join(publicDir, file))) throw new Error(`Solution "${s.slug}": image file public${file} is missing.`);
  }
}

// ---------- Shared Prerender Helpers ----------
const pictureTag = (a, { priority = false, sizes = '(max-width: 640px) 100vw, 768px' } = {}) =>
  `<picture><source type="image/webp" srcset="${a.coverWebp800} 800w, ${a.coverWebp} 1200w" sizes="${sizes}"><img src="${a.coverImage}" alt="${esc(a.coverAlt)}" width="${a.coverWidth}" height="${a.coverHeight}" loading="${priority ? 'eager' : 'lazy'}"${priority ? ' fetchpriority="high"' : ''} decoding="async"></picture>`;

const globalNavHtml = () => `<nav aria-label="منوی اصلی چندبوم">
  <a href="/">صفحه اصلی</a> ·
  <a href="/features">امکانات</a> ·
  <a href="/pricing">تعرفه‌ها</a> ·
  <a href="/expense-tracker">مدیریت هزینه</a> ·
  <a href="/budgeting">بودجه‌بندی</a> ·
  <a href="/personal-accounting">حسابداری شخصی</a> ·
  <a href="/ai-financial-assistant">هوش مصنوعی مالی</a> ·
  <a href="/group-expense-dong">محاسبه دنگ</a> ·
  <a href="/savings-goals">اهداف پس‌انداز</a> ·
  <a href="/articles">مجله آموزشی</a> ·
  <a href="/faq">سوالات متداول</a> ·
  <a href="/about">درباره ما</a> ·
  <a href="/contact">تماس با ما</a> ·
  <a href="/privacy">حریم خصوصی</a>
</nav>`;

function renderBlock(b) {
  switch (b.type) {
    case 'p': return `<p>${esc(b.text)}</p>`;
    case 'ul': return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    case 'table': return `<table><tbody>${b.rows.map((r, ri) => `<tr>${r.map((c) => (ri === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;
    case 'faq': return b.items.map((q) => `<h3>${esc(q.q)}</h3><p>${esc(q.a)}</p>`).join('');
    case 'image': return `<figure><picture><source type="image/webp" srcset="${esc(b.webp800)} 800w, ${esc(b.webp)} 1200w" sizes="(min-width: 768px) 680px, 100vw"><img src="${esc(b.src)}" alt="${esc(b.alt)}" width="${b.width}" height="${b.height}" loading="lazy" decoding="async"></picture>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
    default: return '';
  }
}

const CATEGORY_TO_SOLUTION = {
  'مدیریت مالی شخصی': 'personal-accounting',
  'فناوری مالی و هوش مصنوعی': 'ai-financial-assistant',
  'آموزش استفاده از چندبوم': 'ai-financial-assistant',
  'بودجه‌بندی و کنترل هزینه': 'budgeting',
  'پس‌انداز و اهداف مالی': 'savings-goals',
  'پس‌انداز هدفمند': 'savings-goals',
  'مدیریت بدهی': 'budgeting',
  'جریان نقدی و نقدینگی': 'expense-tracker',
  'ترازنامه شخصی': 'personal-accounting',
  'درآمد نامنظم': 'budgeting',
  'امنیت مالی': 'personal-accounting',
  'خرید اقساطی و تصمیم مالی': 'budgeting',
  'دنگ و هزینه‌های گروهی': 'group-expense-dong',
};

const SLUG_TO_SOLUTION = {
  'automatic-bank-sms-tracking': 'expense-tracker',
  'manage-daily-expenses': 'expense-tracker',
  'reduce-monthly-expenses-guide': 'expense-tracker',
  'group-expense-dong-guide': 'group-expense-dong',
  'personal-accounting-guide': 'personal-accounting',
  'best-personal-finance-app': 'personal-accounting',
};

function renderArticleBody(a, all) {
  const toc = a.sections.map((s, i) => `<li><a href="#${anchor(i)}">${esc(s.heading)}</a></li>`).join('');
  const body = a.sections.map((s, i) =>
    `<section id="${anchor(i)}"><h2>${esc(s.heading)}</h2>${s.blocks.map(renderBlock).join('')}</section>`).join('');
  const related = all.filter((x) => x.slug !== a.slug).slice(0, 3)
    .map((x) => `<li><a href="/articles/${x.slug}">${esc(x.title)}</a></li>`).join('');
  const targetSolSlug = SLUG_TO_SOLUTION[a.slug] || CATEGORY_TO_SOLUTION[a.category] || 'expense-tracker';
  const sol = solutions.find((s) => s.slug === targetSolSlug);

  return `<main dir="rtl">${globalNavHtml()}<article>
<nav aria-label="مسیر راهنما"><ol><li><a href="/articles">مجله ${SITE_NAME}</a></li><li>${esc(a.category)}</li></ol></nav>
<header><p>${esc(a.category)}</p><h1>${esc(a.title)}</h1><p>${esc(a.description)}</p>
<p>انتشار: ${formatDate(a.publishedAt)} · به‌روزرسانی: ${formatDate(a.updatedAt)} · زمان مطالعه: ${fa(a.readingTime)} دقیقه</p></header>
<figure>${pictureTag(a, { priority: true })}</figure>
<nav aria-label="فهرست مطالب"><strong>فهرست مطالب</strong><ol>${toc}</ol></nav>
${body}
<aside><p>این مطلب آموزشی است و جایگزین مشاوره تخصصی مالی یا حقوقی نیست.</p></aside>
<p>ابزارهای مرتبط با این راهنما در صفحه ${sol ? `<a href="${sol.path}">${esc(sol.navLabel)} (${esc(sol.primaryKeyword)})</a> و ` : ''}<a href="/features">صفحه امکانات چندبوم</a> در دسترس هستند.</p>
<section><h2>مطالب مرتبط</h2><ul>${related}</ul></section>
<p><a href="/articles">همه مقالات</a> · <a href="/">ورود به چندبوم</a></p>
</article></main>`;
}

function renderBlogIndexBody(all) {
  const cards = all.map((a) => `<li><article><a href="/articles/${a.slug}">${pictureTag(a, { sizes: '(max-width: 640px) 100vw, 384px' })}</a><p>${esc(a.category)}</p><h2><a href="/articles/${a.slug}">${esc(a.title)}</a></h2><p>${esc(a.description)}</p><p>${formatDate(a.publishedAt)} · زمان مطالعه: ${fa(a.readingTime)} دقیقه</p></article></li>`).join('');
  return `<main dir="rtl">${globalNavHtml()}<header><h1>دانش مالی؛ برای تصمیم‌های هوشمندانه‌تر</h1><p>${fa(all.length)} راهنمای آموزشی درباره بودجه‌بندی، پس‌انداز، مدیریت بدهی، دنگ گروهی و نقش هوش مصنوعی در مدیریت مالی شخصی.</p></header><ul>${cards}</ul></main>`;
}

function renderSolutionBody(s) {
  const benefits = s.benefits.map((b) => `<li><h3>${esc(b.title)}</h3><p>${esc(b.description)}</p></li>`).join('');
  const table = `<table><tbody>${s.comparisonRows.map((r, ri) => `<tr>${r.map((c) => (ri === 0 ? `<th>${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;
  const faqs = s.faqs.map((q) => `<div><h3>${esc(q.q)}</h3><p>${esc(q.a)}</p></div>`).join('');
  const relArts = s.relatedArticleSlugs
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean)
    .map((a) => `<li><a href="/articles/${a.slug}">${esc(a.title)}</a></li>`).join('');
  const relSols = s.relatedSolutions
    .map((slug) => solutions.find((x) => x.slug === slug))
    .filter(Boolean)
    .map((x) => `<li><a href="${x.path}">${esc(x.navLabel)} — ${esc(x.primaryKeyword)}</a></li>`).join('');

  return `<main dir="rtl">${globalNavHtml()}<article>
<nav aria-label="مسیر صفحه"><ol><li><a href="/">چندبوم</a></li><li><a href="/features">امکانات</a></li><li>${esc(s.navLabel)}</li></ol></nav>
<header><p>${esc(s.primaryKeyword)}</p><h1>${esc(s.h1)}</h1><p>${esc(s.lead)}</p><p><a href="/?tab=${esc(s.targetTab)}">${esc(s.ctaLabel)}</a> · <a href="/pricing">مشاهده تعرفه‌ها</a></p></header>
<figure><picture><source type="image/webp" srcset="${esc(s.webp800)} 800w, ${esc(s.webp)} 1200w" sizes="(max-width: 640px) 100vw, 1000px"><img src="${esc(s.image)}" alt="${esc(s.imageAlt)}" width="1200" height="670" loading="eager" fetchpriority="high" decoding="async"></picture></figure>
<section><h2>قابلیت‌های کلیدی</h2><ul>${benefits}</ul></section>
<section><h2>${esc(s.comparisonTitle)}</h2>${table}</section>
<section><h2>${esc(s.exampleTitle)}</h2><p>${esc(s.exampleBody)}</p></section>
<section><h2>سوالات متداول</h2>${faqs}</section>
${relArts ? `<section><h2>مقالات آموزشی مرتبط</h2><ul>${relArts}</ul></section>` : ''}
${relSols ? `<section><h2>سایر راهکارهای چندبوم</h2><ul>${relSols}</ul></section>` : ''}
</article></main>`;
}

const PRICING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'چندبوم (Chandboom)',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  url: `${SITE}/pricing`,
  offers: [
    { '@type': 'Offer', name: 'طرح رایگان همیشگی', price: '0', priceCurrency: 'IRR', availability: 'https://schema.org/InStock', url: `${SITE}/pricing` },
    { '@type': 'Offer', name: 'طرح برنزی چندبوم', price: '500000', priceCurrency: 'IRR', availability: 'https://schema.org/InStock', url: `${SITE}/pricing` },
    { '@type': 'Offer', name: 'طرح طلایی (Pro) چندبوم', price: '800000', priceCurrency: 'IRR', availability: 'https://schema.org/InStock', url: `${SITE}/pricing` },
    { '@type': 'Offer', name: 'طرح VIP اختصاصی چندبوم', price: '1500000', priceCurrency: 'IRR', availability: 'https://schema.org/InStock', url: `${SITE}/pricing` },
  ],
};

const FAQ_STATIC_ITEMS = [
  { q: 'سامانه چندبوم چیست و چه کمکی به مدیریت مالی من می‌کند؟', a: 'چندبوم یک سامانه هوشمند مدیریت مالی شخصی (PFM) است که با ترکیب تحلیل هوش مصنوعی، ثبت آسان پیامک‌های بانکی، تقسیم عادلانه دنگ گروهی و یادآورهای موعد چک و اقساط، به شما کمک می‌کند بر جریان نقدی، هزینه‌ها و پس‌انداز ماهانه خود تسلط کامل داشته باشید.' },
  { q: 'آیا چندبوم به رمز دوم یا اطلاعات حساب بانکی من دسترسی دارد؟', a: 'خیر، به هیچ وجه. چندبوم هیچ‌گونه دسترسی به اطلاعات محرمانه بانکی، رمزهای عبور، شماره CVV2 یا حساب‌های شما ندارد. فرآیند ثبت تراکنش بر اساس اطلاعات ارسالی پیامک یا ثبت دستی خود شما انجام می‌شود و تمام داده‌ها در لایه پایگاه داده رمزنگاری می‌شوند.' },
  { q: 'قابلیت ثبت خودکار پیامک بانکی چگونه کار می‌کند؟', a: 'کافی است متن پیامک واریز یا برداشت از هر بانک ایرانی (ملی، ملت، سامان، بلو، رسالت و ...) را در کادر پیامک بانکی کپی کنید. هوش مصنوعی چندبوم به طور خودکار نوع تراکنش، مبلغ، تاریخ و نام بانک را استخراج کرده و دسته‌بندی مناسب را به شما پیشنهاد می‌دهد.' },
  { q: 'دستیار هوش مصنوعی چندبوم چه قابلیت‌هایی دارد؟', a: 'دستیار هوشمند چندبوم با مدل‌های زبانی پیشرفته هماهنگ شده و می‌تواند وضعیت بودجه ۳ ماه آینده شما را پیش‌بینی کند، خریدهای تکانه‌ای و هیجانی را مهار کند، و شما را در ساخت اهداف مالی و دنگ گروهی راهنمایی نماید.' },
  { q: 'محاسبه دنگ گروهی چگونه کار می‌کند؟', a: 'شما می‌توانید برای سفرها، مهمانی‌ها یا خرج‌های اشتراکی خانه یک گروه دنگ بسازید. هر فرد هزینه‌هایی که پرداخت کرده را ثبت می‌کند و سیستم با الگوریتم کمینه‌سازی تسویه، مشخص می‌کند چه کسی باید به چه کسی و چه مبلغی پرداخت کند تا تسویه کامل حاصل شود.' },
  { q: 'تفاوت نسخه رایگان و اشتراک طلایی (Pro) چیست؟', a: 'نسخه رایگان امکان ثبت تراکنش و بودجه‌بندی پایه را فراهم می‌کند. اشتراک طلایی شامل دسترسی کامل به دستیار هوش مصنوعی، پیش‌بینی ۳ ماهه بودجه، ثبت صوتی، خروجی گزارش‌های اکسل با فرمت رسمی و پشتیبانی اختصاصی می‌باشد.' },
  { q: 'فرآیند فعال‌سازی اشتراک طلایی چگونه است؟', a: 'پرداخت از طریق کارت‌به‌کارت مطمئن شتابی انجام می‌پذیرد. پس از ثبت شماره پیگیری و فیش، بررسی توسط کارشناسان انجام شده و اشتراک شما فعال می‌گردد.' },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_STATIC_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

function renderHomeBody() {
  const solLinks = solutions.map((s) => `<li><a href="${s.path}">${esc(s.navLabel)} (${esc(s.primaryKeyword)})</a>: ${esc(s.description)}</li>`).join('');
  const featured = articles.filter((a) => a.isFeatured).slice(0, 3);
  const artLinks = (featured.length ? featured : articles.slice(0, 3))
    .map((a) => `<li><a href="/articles/${a.slug}">${esc(a.title)}</a></li>`).join('');
  return `<main dir="rtl">${globalNavHtml()}
<header>
  <h1>چندبوم، مدیریت هوشمندانه مالی و بودجه‌بندی شخصی</h1>
  <p>ثبت فوری درآمد و هزینه با پیامک بانکی و دستیار هوش مصنوعی، بودجه‌بندی ماهانه به تومان و تاریخ شمسی، و محاسبه دقیق دنگ گروهی — مستقیم در مرورگر و بدون نیاز به نصب.</p>
  <p><a href="/?tab=dashboard">ورود به نسخه تحت وب (رایگان)</a> · <a href="/features">آشنایی با امکانات</a></p>
</header>
<section><h2>ویژگی‌های برتر چندبوم</h2><ul>
  <li>امنیت داده‌ها با رمزنگاری چندلایه و بدون درخواست رمز بانکی</li>
  <li>رابط کاملاً فارسی، تقویم شمسی و واحد تومان بدون نیاز به دانش حسابداری</li>
  <li>دسترسی تحت وب از مرورگر موبایل، تبلت و لپ‌تاپ</li>
  <li>تحلیل مالی و پیش‌بینی هوشمند جریان نقدینگی ۳ ماهه</li>
</ul></section>
<section><h2>مدیریت خرج‌های جمعی و دونگی</h2><p>تقسیم مساوی، سفارشی، آیتمی و حالت خانوادگی با الگوریتم کمینه‌سازی انتقال‌های تسویه.</p></section>
<section><h2>راهکارهای تخصصی مدیریت مالی شخصی در چندبوم</h2><ul>${solLinks}</ul></section>
<section><h2>راهنمای عملی مدیریت مالی شخصی</h2><ul>${artLinks}</ul></section>
</main>`;
}

function renderFeaturesBody() {
  const solLinks = solutions.map((s) => `<li><a href="${s.path}">${esc(s.navLabel)}</a> — ${esc(s.description)}</li>`).join('');
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>ابزارهای جامع برای تسلط بر جریان نقدی و آینده مالی شما</h1><p>چندبوم با هدف ساده‌سازی پیچیدگی‌های حسابداری شخصی و ارائه ابزارهای تحلیلی کاربردی طراحی شده است.</p></header>
<section><h2>قابلیت‌های کلیدی چندبوم</h2><ul>
  <li>ثبت خودکار پیامک بانکی شتاب بدون افشای رمز</li>
  <li>دستیار هوش مصنوعی فارسی با ورودی صوتی و متنی</li>
  <li>تایم‌لاین فصلی و گزارش‌های دقیق درآمد و هزینه</li>
  <li>تقسیم و تسویه عادلانه دنگ و هزینه‌های گروهی</li>
  <li>اهداف پس‌انداز و یادآور چک صیادی و اقساط</li>
  <li>خروجی اکسل چندبرگی و رمزنگاری امنیتی RLS</li>
</ul></section>
<section><h2>صفحات اختصاصی هر ابزار</h2><ul>${solLinks}</ul></section>
</main>`;
}

function renderPricingBody() {
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>تعرفه و پلن‌های اشتراک چندبوم</h1><p>از ثبت پایه رایگان تا امکانات تحلیلی پیشرفته، دستیار هوشمند، پیش‌بینی بودجه و خروجی اکسل.</p></header>
<table><tbody>
  <tr><th>طرح</th><th>مبلغ ماهانه</th><th>امکانات اصلی</th></tr>
  <tr><td>رایگان همیشگی</td><td>۰ تومان</td><td>ثبت دستی تراکنش، داشبورد پایه، تا ۲ گروه دنگ</td></tr>
  <tr><td>طرح برنزی</td><td>۵۰,۰۰۰ تومان</td><td>دنگ نامحدود، ۲۰ پرسش هوش مصنوعی ماهانه، پیش‌بینی ۳ ماهه و اکسل</td></tr>
  <tr><td>طرح طلایی (Pro)</td><td>۸۰,۰۰۰ تومان</td><td>۱۰۰ تا ۱۵۰ پرسش هوش مصنوعی، ثبت صوتی و اسکن پیامک نامحدود</td></tr>
  <tr><td>طرح VIP اختصاصی</td><td>۱۵۰,۰۰۰ تومان</td><td>۵۰۰ پرسش هوش مصنوعی، تحلیل پیشرفته، پشتیبانی اختصاصی و نشان VIP</td></tr>
</tbody></table>
<p><a href="/faq">سوالات متداول اشتراک</a> · <a href="/contact">ارتباط با پشتیبانی</a></p>
</main>`;
}

function renderFaqBody() {
  const items = FAQ_STATIC_ITEMS.map((item) => `<div><h2>${esc(item.q)}</h2><p>${esc(item.a)}</p></div>`).join('');
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>سوالات متداول کاربران چندبوم</h1><p>پاسخ سریع به رایج‌ترین پرسش‌ها درباره قابلیت‌های سامانه، امنیت حساب کاربری، ثبت پیامک بانکی و اشتراک‌ها.</p></header>
<section>${items}</section>
</main>`;
}

function renderAboutBody() {
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>درباره چندبوم — خلق آرامش و شفافیت در مدیریت مالی شخصی</h1><p>چندبوم با هدف ساده‌سازی حسابداری شخصی به زبان فارسی، با تقویم شمسی و واحد پولی تومان طراحی شده است.</p></header>
<section><h2>اصول زیربنایی طراحی چندبوم</h2><ul>
  <li>عدم نیاز به نصب اپلیکیشن بومی و دسترسی یکپارچه در مرورگر</li>
  <li>حریم خصوصی پیش‌فرض و عدم درخواست رمز بانکی</li>
  <li>پردازش ساختاریافته فارسی برای هزینه‌های روزمره و دنگ گروهی</li>
</ul></section>
<section><h2>استانداردهای تحریریه و شفافیت محتوای مجله چندبوم</h2><p>تمام مقالات آموزشی چندبوم بر پایه مثال‌های ملموس به تومان و منابع معتبر مدیریت مالی نوشته و بازنگری می‌شوند و جایگزین مشاوره حقوقی یا مالی رسمی نیستند.</p></section>
</main>`;
}

function renderContactBody() {
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>تماس با ما و پشتیبانی چندبوم</h1><p>برای گزارش خطا، پرسش فنی یا پیشنهاد بهبود با پشتیبانی چندبوم در ارتباط باشید.</p></header>
<section><h2>راه‌های ارتباط رسمی</h2><p>ایمیل پشتیبانی رسمی: <a href="mailto:support@chandboom.ir">support@chandboom.ir</a></p><p>کاربران عضو می‌توانند از داخل پنل کاربری در بخش تیکت و پشتیبانی وضعیت درخواست خود را پیگیری کنند.</p></section>
</main>`;
}

function renderPrivacyBody() {
  return `<main dir="rtl">${globalNavHtml()}
<header><h1>حریم خصوصی و امنیت داده‌های مالی در چندبوم</h1><p>توضیح شفاف درباره اطلاعات ذخیره‌شده، عدم درخواست رمز بانکی، کنترل دسترسی RLS و مدیریت کوکی‌های تحلیلی.</p></header>
<section><h2>اصول حفاظت از داده‌ها</h2><ul>
  <li>عدم دریافت رمز دوم، CVV2 یا دسترسی مستقیم به حساب‌های بانکی</li>
  <li>جداسازی داده‌های هر کاربر با سیاست‌های امنیتی Row Level Security (RLS)</li>
  <li>اجرای تحلیل بازدید (GA4) فقط پس از رضایت کاربر</li>
  <li>محتوای آموزشی و تحلیلی دستیار جایگزین مشاوره رسمی حقوقی یا سرمایه‌گذاری نیست</li>
</ul></section>
</main>`;
}

// ---------- Static Routes + Solution Routes ----------
const STATIC_PAGES = [
  {
    path: '/',
    title: 'چندبوم | مدیریت مالی هوشمند و مدیریت مالی شخصی با هوش مصنوعی',
    description: 'چندبوم: مدیریت مالی شخصی با هوش مصنوعی، ثبت خودکار پیامک بانکی، تحلیل بودجه و پیش‌بینی جریان نقدینگی، و محاسبه عادلانه دنگ.',
    priority: '1.0', changefreq: 'daily',
    body: renderHomeBody(),
  },
  {
    path: '/features',
    title: 'امکانات مدیریت مالی شخصی | چندبوم',
    description: 'ثبت تراکنش با صدا و پیامک بانکی، بودجه‌بندی هوشمند، یادآور اقساط و چک، اهداف مالی و دستیار هوش مصنوعی چندبوم.',
    priority: '0.9', changefreq: 'weekly',
    body: renderFeaturesBody(),
  },
  {
    path: '/pricing',
    title: 'تعرفه و پلن‌های اشتراک | چندبوم',
    description: 'پلن‌های اشتراک چندبوم از رایگان همیشگی تا برنزی، طلایی و VIP با پرداخت کارت به کارت و بررسی شفاف امکانات.',
    priority: '0.9', changefreq: 'weekly',
    jsonLd: PRICING_JSON_LD,
    body: renderPricingBody(),
  },
  {
    path: '/faq',
    title: 'سوالات متداول | چندبوم',
    description: 'پاسخ پرسش‌های رایج درباره حساب کاربری، پرداخت اشتراک، امنیت داده‌ها، ثبت پیامک بانکی و کار با دستیار هوش مصنوعی چندبوم.',
    priority: '0.7', changefreq: 'monthly',
    jsonLd: FAQ_JSON_LD,
    body: renderFaqBody(),
  },
  {
    path: '/about',
    title: 'درباره چندبوم | تیم، ماموریت و استاندارد تحریریه',
    description: 'چندبوم چیست، چرا ساخته شد و با چه اصول شفافیت و امنیت به مدیریت مالی شخصی کاربران کمک می‌کند.',
    priority: '0.6', changefreq: 'monthly',
    body: renderAboutBody(),
  },
  {
    path: '/contact',
    title: 'تماس با چندبوم | پشتیبانی و ارسال پیام',
    description: 'راه‌های ارتباط با تیم پشتیبانی چندبوم، ایمیل رسمی و ثبت تیکت برای پرسش، مشکل فنی یا پیشنهاد.',
    priority: '0.5', changefreq: 'monthly',
    body: renderContactBody(),
  },
  {
    path: '/privacy',
    title: 'حریم خصوصی و امنیت داده‌های مالی | چندبوم',
    description: 'سیاست حریم خصوصی و امنیت اطلاعات در چندبوم: عدم دریافت رمز بانکی، تفکیک داده‌ها با RLS و شفافیت تحلیل‌های آماری.',
    priority: '0.5', changefreq: 'monthly',
    body: renderPrivacyBody(),
  },
  {
    path: '/articles',
    title: 'مجله چندبوم | راهنمای مدیریت مالی شخصی',
    description: 'مقالات کاربردی درباره بودجه‌بندی، پس‌انداز، بدهی، دنگ گروهی و استفاده از هوش مصنوعی در مدیریت مالی شخصی.',
    priority: '0.8', changefreq: 'weekly',
    body: renderBlogIndexBody(articles),
  },
].map((p) => ({ ...p, lastmod: STATIC_LASTMOD }));

const SOLUTION_PAGES = solutions.map((s) => {
  const canonical = `${SITE}${s.path}`;
  return {
    path: s.path,
    title: s.seoTitle,
    description: s.description,
    keywords: [s.primaryKeyword, ...s.secondaryKeywords].join(', '),
    image: absImage(s.image),
    imageAlt: s.imageAlt,
    imageWidth: 1200,
    imageHeight: 670,
    imageTitle: s.h1,
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: STATIC_LASTMOD,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: s.seoTitle,
          description: s.description,
          url: canonical,
          inLanguage: 'fa-IR',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: s.navLabel, item: canonical },
          ],
        },
        {
          '@type': 'SoftwareApplication',
          name: `${s.navLabel} در ${SITE_NAME}`,
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Web',
          url: canonical,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'IRR' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: s.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
    body: renderSolutionBody(s),
  };
});

// ---------- Article Routes ----------
const ARTICLE_PAGES = articles.map((a) => {
  const url = `${SITE}/articles/${a.slug}`;
  const graph = [
    {
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.description,
      keywords: a.keywords.join(', '),
      image: { '@type': 'ImageObject', url: absImage(a.coverImage), width: a.coverWidth, height: a.coverHeight, caption: a.coverAlt },
      mainEntityOfPage: url,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt,
      inLanguage: 'fa-IR',
      articleSection: a.category,
      author: { '@type': 'Organization', name: 'مجله چندبوم' },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'مجله چندبوم', item: `${SITE}/articles` },
        { '@type': 'ListItem', position: 2, name: a.title, item: url },
      ],
    },
  ];
  const faq = a.sections.flatMap((s) => s.blocks).flatMap((b) => (b.type === 'faq' ? b.items : []));
  if (faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  const inlineImages = a.sections
    .flatMap((s) => s.blocks)
    .filter((b) => b.type === 'image')
    .map((b) => ({
      loc: absImage(b.src),
      title: b.alt,
      caption: b.caption || b.alt,
    }));

  return {
    path: `/articles/${a.slug}`,
    image: absImage(a.coverImage),
    imageAlt: a.coverAlt,
    imageWidth: a.coverWidth,
    imageHeight: a.coverHeight,
    imageTitle: a.title,
    inlineImages,
    title: a.seoTitle,
    description: a.description,
    keywords: a.keywords.join(', '),
    priority: '0.8',
    changefreq: 'monthly',
    lastmod: a.updatedAt,
    type: 'article',
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
    body: renderArticleBody(a, articles),
  };
});

const ALL_PAGES = [...STATIC_PAGES, ...SOLUTION_PAGES, ...ARTICLE_PAGES];

const stripOwnedHead = (html) => html
  .replace(/<title>[\s\S]*?<\/title>/g, '')
  .replace(/<meta\s+(?:name|property)="(?:description|keywords|robots|googlebot|author|title|og:[^"]*|twitter:[^"]*)"[^>]*>\s*/g, '')
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
  .replace(/<link rel="alternate"[^>]*>\s*/g, '')
  .replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/g, '');

const noscriptNav = `<noscript>
      <nav aria-label="صفحات اصلی">
        <a href="/features">امکانات</a> | <a href="/pricing">تعرفه</a> | <a href="/expense-tracker">مدیریت هزینه</a> |
        <a href="/budgeting">بودجه‌بندی</a> | <a href="/group-expense-dong">محاسبه دنگ</a> |
        <a href="/articles">مجله</a> | <a href="/faq">سوالات متداول</a> | <a href="/privacy">حریم خصوصی</a>
      </nav>
      <p>برای تجربه کامل تعاملی چندبوم، جاوااسکریپت مرورگر را فعال کنید.</p>
    </noscript>
    <div id="root"></div>`;

function buildHtml(page) {
  const canonical = `${SITE}${page.path}`;
  const image = page.image || DEFAULT_IMAGE;
  let html = stripOwnedHead(template);
  const headBlock = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.keywords ? `<meta name="keywords" content="${esc(page.keywords)}" />` : '',
    '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />',
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${page.type || 'website'}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    page.imageAlt ? `<meta property="og:image:alt" content="${esc(page.imageAlt)}" />` : '',
    page.imageWidth ? `<meta property="og:image:width" content="${page.imageWidth}" />` : '',
    page.imageHeight ? `<meta property="og:image:height" content="${page.imageHeight}" />` : '',
    '<meta property="og:site_name" content="چندبوم (Chandboom)" />',
    '<meta property="og:locale" content="fa_IR" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    page.imageAlt ? `<meta name="twitter:image:alt" content="${esc(page.imageAlt)}" />` : '',
    page.path === '/' ? rootGraphBlock : jsonLdBlock(page.jsonLd || {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      url: canonical,
      inLanguage: 'fa-IR',
      isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE },
    }),
  ].filter(Boolean).join('\n    ');
  html = html.replace('</head>', `    ${headBlock}\n  </head>`);
  const rootEl = page.body ? `<div id="root">${page.body}</div>` : '<div id="root"></div>';
  html = html.replace('<div id="root"></div>', noscriptNav.replace('<div id="root"></div>', rootEl));
  return html;
}

for (const page of ALL_PAGES) {
  const outDir = page.path === '/' ? distDir : path.join(distDir, page.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), buildHtml(page), 'utf8');
}

// ---------- Sitemap Generation ----------
const MARKETING = JSON.parse(fs.readFileSync(marketingPath, 'utf8'));
const marketingImageEntries = () => MARKETING.map((m) => `
    <image:image>
      <image:loc>${SITE}/images/marketing/${m.slug}-1200.jpg</image:loc>
      <image:title>${esc(m.title)}</image:title>
      <image:caption>${esc(m.caption)}</image:caption>
    </image:image>`).join('');

const pageImagesXml = (p) => {
  const items = [];
  const seenLocs = new Set();
  if (p.image) {
    seenLocs.add(p.image);
    items.push(`
    <image:image>
      <image:loc>${p.image}</image:loc>
      <image:title>${esc(p.imageTitle)}</image:title>
      <image:caption>${esc(p.imageAlt)}</image:caption>
    </image:image>`);
  }
  if (Array.isArray(p.inlineImages)) {
    for (const img of p.inlineImages) {
      if (seenLocs.has(img.loc)) continue;
      seenLocs.add(img.loc);
      items.push(`
    <image:image>
      <image:loc>${img.loc}</image:loc>
      <image:title>${esc(img.title)}</image:title>
      <image:caption>${esc(img.caption)}</image:caption>
    </image:image>`);
    }
  }
  return items.join('');
};

const urls = ALL_PAGES.map((p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>${p.path === '/' ? marketingImageEntries() : ''}${pageImagesXml(p)}
  </url>`).join('\n');

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`,
  'utf8'
);

console.log(`SEO: generated ${ALL_PAGES.length} prerendered HTML routes (${STATIC_PAGES.length} core, ${SOLUTION_PAGES.length} solutions, ${ARTICLE_PAGES.length} articles) and sitemap.xml.`);
