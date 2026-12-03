import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';
import { ARTICLES } from '../data/articles';
import { SOLUTION_PAGES, getSolutionBySlug } from '../data/solutionPages';
import { useApp } from '../context/AppContext';
import { trackEvent } from '../lib/analytics';

interface SolutionLandingPageProps {
  slug: string;
}

const SITE = 'https://chandboom.ir';

export const SolutionLandingPage: React.FC<SolutionLandingPageProps> = ({ slug }) => {
  const page = getSolutionBySlug(slug);
  const { setActiveTab } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (page) {
      trackEvent('solution_page_view', { page_slug: page.slug, keyword: page.primaryKeyword });
    }
  }, [page]);

  if (!page) return null;

  const canonicalUrl = `${SITE}${page.path}`;
  const relatedArticles = page.relatedArticleSlugs
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const siblingSolutions = page.relatedSolutions
    .map((s) => SOLUTION_PAGES.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: page.seoTitle,
        description: page.description,
        url: canonicalUrl,
        inLanguage: 'fa-IR',
        isPartOf: { '@type': 'WebSite', name: 'چندبوم', url: SITE },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'چندبوم', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'امکانات', item: `${SITE}/features` },
          { '@type': 'ListItem', position: 3, name: page.navLabel, item: canonicalUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: `چندبوم — ${page.navLabel}`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        url: canonicalUrl,
        inLanguage: 'fa-IR',
        description: page.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IRR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const handleOpenTool = () => {
    trackEvent('cta_click', { location: 'solution_page', slug: page.slug, target_tab: page.targetTab });
    setActiveTab(page.targetTab);
    navigate('/');
  };

  return (
    <SEOLayout>
      <SEOHead
        title={page.seoTitle}
        description={page.description}
        keywords={[page.primaryKeyword, ...page.secondaryKeywords].join('، ')}
        image={`${SITE}${page.image}`}
        imageAlt={page.imageAlt}
        imageWidth={1200}
        imageHeight={670}
        canonicalPath={page.path}
        structuredData={structuredData}
      />

      <div className="space-y-14">
        <nav aria-label="مسیر راهنما" className="text-xs text-zinc-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-emerald-700">خانه</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/features" className="hover:text-emerald-700">امکانات</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-800 dark:text-zinc-200 font-semibold">{page.navLabel}</li>
          </ol>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 text-right">
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {page.primaryKeyword} · سامانه تحت وب چندبوم
            </p>
            <h1 className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white leading-[1.4]">
              {page.h1}
            </h1>
            <p className="text-sm sm:text-base leading-8 text-zinc-600 dark:text-zinc-300">
              {page.lead}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleOpenTool}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap"
              >
                <span>{page.ctaLabel}</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-700 text-sm font-bold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 transition whitespace-nowrap"
              >
                مقایسه طرح‌ها و قیمت
              </Link>
            </div>
          </div>

          <figure className="lg:col-span-6 overflow-hidden rounded-3xl border border-emerald-100 dark:border-emerald-900/60 bg-white dark:bg-[#0B1510]">
            <picture>
              <source type="image/webp" srcSet={`${page.webp800} 800w, ${page.webp} 1200w`} sizes="(max-width: 1024px) 100vw, 560px" />
              <img
                src={page.image}
                alt={page.imageAlt}
                width={1200}
                height={670}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
            </picture>
          </figure>
        </header>

        <section aria-labelledby="benefits-heading" className="space-y-6">
          <h2 id="benefits-heading" className="text-2xl font-black text-zinc-950 dark:text-white">
            چرا این ابزار در چندبوم کارآمد است؟
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {page.benefits.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-2"
              >
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">{item.title}</h3>
                </div>
                <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="comparison-heading" className="space-y-5">
          <h2 id="comparison-heading" className="text-2xl font-black text-zinc-950 dark:text-white">
            {page.comparisonTitle}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E2E8E4] dark:border-[#1E2E25] bg-white dark:bg-[#0F1713]">
            <table className="w-full min-w-[360px] text-right text-sm">
              <tbody>
                {page.comparisonRows.map((row, ri) => (
                  <tr
                    key={ri}
                    className={
                      ri === 0
                        ? 'bg-emerald-50 font-bold text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : 'border-t border-zinc-100 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                    }
                  >
                    {row.map((cell, ci) =>
                      ri === 0 ? (
                        <th key={ci} className="px-4 py-3.5 font-extrabold">{cell}</th>
                      ) : (
                        <td key={ci} className="px-4 py-3.5">{cell}</td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="example-heading" className="p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-3">
          <h2 id="example-heading" className="text-xl font-black text-emerald-950 dark:text-emerald-100">
            {page.exampleTitle}
          </h2>
          <p className="text-sm sm:text-base leading-8 text-zinc-700 dark:text-zinc-300">
            {page.exampleBody}
          </p>
        </section>

        <section aria-labelledby="solution-faq-heading" className="space-y-5">
          <h2 id="solution-faq-heading" className="text-2xl font-black text-zinc-950 dark:text-white">
            پرسش‌های متداول درباره {page.navLabel}
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] space-y-2"
              >
                <h3 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-white">{faq.q}</h3>
                <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2 id="related-articles-heading" className="text-xl font-black text-zinc-950 dark:text-white">
                راهنماهای آموزشی مرتبط در مجله چندبوم
              </h2>
              <Link to="/articles" className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap">
                همه مقالات ←
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="p-5 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] hover:border-emerald-500/50 transition flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">{art.category}</span>
                    <h3 className="text-sm font-extrabold leading-7 text-zinc-900 dark:text-white">{art.title}</h3>
                  </div>
                  <span className="text-xs font-bold text-zinc-500">مطالعه مقاله ←</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {siblingSolutions.length > 0 && (
          <section aria-labelledby="related-solutions-heading" className="space-y-4">
            <h2 id="related-solutions-heading" className="text-lg font-black text-zinc-900 dark:text-white">
              سایر راهکارهای مدیریت مالی در چندبوم
            </h2>
            <div className="flex flex-wrap gap-3">
              {siblingSolutions.map((sol) => (
                <Link
                  key={sol.slug}
                  to={sol.path}
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] hover:border-emerald-500 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition whitespace-nowrap"
                >
                  {sol.navLabel}
                </Link>
              ))}
              <Link
                to="/privacy"
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] hover:border-emerald-500 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                حریم خصوصی و امنیت داده‌ها
              </Link>
            </div>
          </section>
        )}
      </div>
    </SEOLayout>
  );
};
