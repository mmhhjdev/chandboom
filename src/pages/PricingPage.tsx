import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOLayout } from '../components/SEOLayout';
import { SEOHead } from '../components/SEOHead';
import { ArticleLinks } from '../components/ArticleLinks';
import { formatToman } from '../utils/formatters';
import { ChandIcon } from '../components/icons/ChandIcon';
import { trackEvent } from '../lib/analytics';

export const PricingPage: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  useEffect(() => {
    trackEvent('pricing_view');
  }, []);

  const bronzePrice = billingCycle === 'monthly' ? 50000 : 540000;
  const bronzeOriginal = billingCycle === 'monthly' ? 80000 : 960000;

  const proPrice = billingCycle === 'monthly' ? 80000 : 864000;
  const proOriginal = billingCycle === 'monthly' ? 100000 : 1200000;

  const vipPrice = billingCycle === 'monthly' ? 150000 : 1620000;
  const vipOriginal = billingCycle === 'monthly' ? 200000 : 240000;

  const pricingSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'چندبوم (Chandboom)',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: 'https://chandboom.ir/pricing',
    inLanguage: 'fa-IR',
    description: 'پلن‌های کاربری چندبوم شامل طرح پایه رایگان و اشتراک‌های برنزی، طلایی (Pro) و VIP.',
    offers: [
      { '@type': 'Offer', name: 'طرح پایه رایگان', price: '0', priceCurrency: 'IRR', url: 'https://chandboom.ir/pricing' },
      { '@type': 'Offer', name: 'اشتراک برنزی ماهانه', price: '500000', priceCurrency: 'IRR', url: 'https://chandboom.ir/pricing' },
      { '@type': 'Offer', name: 'اشتراک طلایی پرو ماهانه', price: '800000', priceCurrency: 'IRR', url: 'https://chandboom.ir/pricing' },
      { '@type': 'Offer', name: 'اشتراک VIP ماهانه', price: '1500000', priceCurrency: 'IRR', url: 'https://chandboom.ir/pricing' },
    ],
  };

  return (
    <SEOLayout>
      <SEOHead
        title="تعرفه و پلن‌های اشتراک | چندبوم"
        description="پلن‌های اشتراک چندبوم شامل طرح رایگان همیشگی، برنزی، طلایی (Pro) و VIP با پرداخت کارت به کارت و تایید دستی."
        canonicalPath="/pricing"
        structuredData={pricingSchema}
      />

      <div className="space-y-12 animate-in fade-in duration-200">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
            تعرفه شفاف اشتراک‌های چندبوم
          </p>
          <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white leading-tight">
            پلن مناسب با نیازهای مالی خود را انتخاب کنید
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            امکان استفاده رایگان برای ثبت نامحدود تراکنش‌ها، یا ارتقا به پلن‌های اشتراکی برای سهمیه دستیار هوشمند و پیش‌بینی بودجه
          </p>

          <div className="pt-3 flex items-center justify-center gap-2">
            <div className="p-1 bg-zinc-100 dark:bg-[#14201A] rounded-2xl border border-[#E2E8E4] dark:border-[#1F2E26] flex items-center text-xs font-bold">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-xl transition cursor-pointer whitespace-nowrap ${
                  billingCycle === 'monthly'
                    ? 'bg-white dark:bg-[#1C2C24] text-zinc-900 dark:text-white shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
                }`}
              >
                ماهانه
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  billingCycle === 'annual'
                    ? 'bg-white dark:bg-[#1C2C24] text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-white'
                }`}
              >
                <span>سالانه</span>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  (۱۰٪ تخفیف مازاد)
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-zinc-900 dark:text-white">طرح پایه</h2>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold">رایگان همیشگی</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                مدیریت کامل تراکنش‌ها بدون دسترسی به هوش مصنوعی
              </p>

              <div className="mb-4">
                <span className="text-2xl font-black text-zinc-900 dark:text-white">۰</span>
                <span className="text-xs text-zinc-500 mr-2">تومان برای همیشه</span>
              </div>

              <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-300">
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>ثبت نامحدود تراکنش‌های درآمد و هزینه</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>دسترسی به نمودارهای پایه تراز مالی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>ایجاد تا ۲ گروه دنگ و ۲ هدف مالی</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-500 font-medium">
                  <span>✕ فاقد دسترسی به هوش مصنوعی</span>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              onClick={() => trackEvent('cta_click', { location: 'pricing_free' })}
              className="w-full py-2.5 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-bold text-center transition cursor-pointer"
            >
              استفاده از نسخه رایگان
            </Link>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0F1713] border border-emerald-300 dark:border-emerald-700/60 shadow-xs flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-zinc-900 dark:text-white">اشتراک برنزی</h2>
                <span className="text-xs text-emerald-700 dark:text-emerald-300 font-bold">اقتصادی</span>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                شروع تجربه هوش مصنوعی با سهمیه کنترل‌شده و اقتصادی
              </p>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {formatToman(bronzePrice).replace(' تومان', '')}
                  </span>
                  <span className="text-xs line-through text-zinc-400">
                    {formatToman(bronzeOriginal)}
                  </span>
                </div>
                <span className="text-xs text-zinc-500 block mt-0.5">
                  تومان / {billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs text-zinc-600 dark:text-zinc-300">
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>۲۰ پرسش ماهانه از هوش مصنوعی چندبوم</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>ثبت صوتی تراکنش با هوش مصنوعی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>استخراج پیامک بانکی با هوش مصنوعی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>دنگ گروهی و یادآورهای اقساط نامحدود</span>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              onClick={() => trackEvent('cta_click', { location: 'pricing_bronze' })}
              className="w-full py-2.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 text-xs font-bold text-center border border-emerald-300 dark:border-emerald-800 transition cursor-pointer"
            >
              انتخاب پلن برنزی
            </Link>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#18261F] to-[#0D1812] border-2 border-emerald-500/80 shadow-xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-white">اشتراک طلایی (Pro)</h2>
                <span className="text-xs font-bold text-emerald-300">محبوب‌ترین</span>
              </div>
              <p className="text-xs text-emerald-200/70 mb-4">
                دسترسی گسترده به هوش مصنوعی و پیش‌بینی بودجه ۳ ماهه
              </p>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-white">
                    {formatToman(proPrice).replace(' تومان', '')}
                  </span>
                  <span className="text-xs line-through text-emerald-300/60">
                    {formatToman(proOriginal)}
                  </span>
                </div>
                <span className="text-xs text-emerald-300 block mt-0.5">
                  تومان / {billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs text-zinc-200">
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>سهمیه ۱۰۰ الی ۱۵۰ پرسش هوش مصنوعی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>پیش‌بینی هوشمند بودجه ۳ ماهه و هشدار کسری</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>سپر ضد خرید هیجانی و مشاور اختصاصی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>خروجی اکسل رسمی با تراز حسابداری</span>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              onClick={() => trackEvent('cta_click', { location: 'pricing_pro' })}
              className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-zinc-950 text-xs font-black text-center transition cursor-pointer shadow-md flex items-center justify-center gap-1.5"
            >
              <ChandIcon name="crown" className="w-3.5 h-3.5" />
              <span>خرید اشتراک طلایی پرو</span>
            </Link>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-[#071F17] to-[#05120E] border-2 border-emerald-500/90 shadow-xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-white">اشتراک VIP ویژه</h2>
                <span className="text-xs font-bold text-emerald-300">حداکثر سهمیه</span>
              </div>
              <p className="text-xs text-emerald-200/70 mb-4">
                سقف ۵۰۰ پرسش هوش مصنوعی با اولویت بررسی فیش
              </p>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-emerald-400">
                    {formatToman(vipPrice).replace(' تومان', '')}
                  </span>
                  <span className="text-xs line-through text-emerald-200/50">
                    {formatToman(vipOriginal)}
                  </span>
                </div>
                <span className="text-xs text-emerald-200/70 block mt-0.5">
                  تومان / {billingCycle === 'monthly' ? 'ماهانه' : 'سالانه'}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs text-zinc-200">
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>۵۰۰ پرسش ماهانه هوش مصنوعی اختصاصی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>پیش‌بینی جامع جریان نقدینگی</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>تخفیف دوره‌ای روی پلن سالانه</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChandIcon name="check" className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>اولویت بررسی فیش و پشتیبانی تیکتی</span>
                </li>
              </ul>
            </div>

            <Link
              to="/"
              onClick={() => trackEvent('cta_click', { location: 'pricing_vip' })}
              className="w-full py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-black text-center transition cursor-pointer shadow-md flex items-center justify-center gap-1.5"
            >
              <ChandIcon name="crown" className="w-3.5 h-3.5" />
              <span>خرید اشتراک VIP</span>
            </Link>
          </div>
        </div>

        <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-white dark:bg-[#0F1713] border border-[#E2E8E4] dark:border-[#1E2E25] text-xs space-y-2 text-zinc-600 dark:text-zinc-300">
          <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white">
            <ChandIcon name="card" className="w-4 h-4 text-emerald-600" />
            <span>نحوه پرداخت و تایید حساب</span>
          </div>
          <p className="leading-relaxed">
            پرداخت اشتراک از طریق انتقال کارت‌به‌کارت بانکی شتاب انجام می‌گیرد. پس از واریز، شناسه پیگیری یا جزئیات فیش را در بخش اشتراک ثبت کنید تا کارشناسان پشتیبانی پس از بررسی، اشتراک شما را فعال نمایند. جزئیات حفظ اطلاعات را در <Link to="/privacy" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">صفحه حریم خصوصی</Link> ببینید.
          </p>
        </div>

        <ArticleLinks />
      </div>
    </SEOLayout>
  );
};
