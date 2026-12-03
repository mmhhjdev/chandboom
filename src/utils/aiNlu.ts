import type { TransactionCategory, TransactionType } from '../types';

export const CANONICAL_EXPENSE_CATEGORIES: TransactionCategory[] = [
  'خوراک و غذا',
  'خرید و پوشاک',
  'حمل و نقل',
  'مسکن و قبوض',
  'سلامت و درمان',
  'آموزش و یادگیری',
  'تفریح و سرگرمی',
  'سایر',
];

export const CANONICAL_INCOME_CATEGORIES: TransactionCategory[] = [
  'حقوق و دستمزد',
  'سرمایه‌گذاری',
  'سایر',
];

const PERSIAN_TO_LATIN_DIGITS: Record<string, string> = {
  '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4', '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4', '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

const JALALI_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند',
];

const PERSIAN_NUMBER_WORDS: Record<string, number> = {
  'نیم': 0.5,
  'یک': 1, 'یه': 1, 'دو': 2, 'سه': 3, 'چهار': 4, 'پنج': 5, 'شش': 6, 'شیش': 6, 'هفت': 7, 'هشت': 8, 'نه': 9,
  'ده': 10, 'یازده': 11, 'دوازده': 12, 'سیزده': 13, 'چهارده': 14, 'پانزده': 15, 'پونزده': 15,
  'شانزده': 16, 'شونزده': 16, 'هفده': 17, 'هجده': 18, 'نوزده': 19,
  'بیست': 20, 'سی': 30, 'چهل': 40, 'پنجاه': 50, 'شصت': 60, 'هفتاد': 70, 'هشتاد': 80, 'نود': 90,
  'صد': 100, 'یکصد': 100, 'دویست': 200, 'سیصد': 300, 'چهارصد': 400, 'پانصد': 500, 'پونصد': 500,
  'ششصد': 600, 'هفتصد': 700, 'هشتصد': 800, 'نهصد': 900,
};

const CATEGORY_KEYWORDS: Array<[TransactionCategory, string[]]> = [
  [
    'خوراک و غذا',
    [
      'سوپرمارکت', 'غذا', 'رستوران', 'شام', 'ناهار', 'صبحانه', 'نان', 'نانوایی', 'بربری', 'سنگک', 'لواش',
      'میوه', 'سبزی', 'تره بار', 'تره‌بار', 'بقالی', 'لیمو', 'پرتقال', 'سیب', 'موز', 'گوجه', 'خیار', 'پیاز',
      'سیب زمینی', 'سیبزمینی', 'سیب‌زمینی', 'گوشت', 'مرغ', 'ماهی', 'لبنیات', 'شیر', 'ماست', 'پنیر', 'کره',
      'تخم مرغ', 'تخم‌مرغ', 'برنج', 'ماکارونی', 'روغن', 'قند', 'شکر', 'چای', 'کافه', 'قهوه', 'بستنی',
      'نوشابه', 'آبمیوه', 'آب معدنی', 'کیک', 'شیرینی', 'اسنپ فود', 'فست فود', 'پیتزا', 'ساندویچ', 'کباب',
      'برگر', 'خواربار', 'هایپر', 'سوپر', 'خوراک', 'میوه‌فروشی', 'میوه فروشی',
    ],
  ],
  [
    'حمل و نقل',
    [
      'اسنپ', 'تپسی', 'بنزین', 'تاکسی', 'مترو', 'اتوبوس', 'تعمیرگاه', 'روغن موتور', 'طرح ترافیک',
      'بلیت', 'بلیط', 'هواپیما', 'قطار', 'پارکینگ', 'عوارض', 'خودرو', 'ماشین', 'موتور', 'کارواش', 'کرایه',
    ],
  ],
  [
    'مسکن و قبوض',
    [
      'اجاره', 'رهن', 'قسط مسکن', 'شارژ ساختمان', 'برق', 'گاز', 'قبض آب', 'تلفن', 'اینترنت',
      'بسته اینترنت', 'شارژ سیم', 'سیمکارت', 'سیم‌کارت', 'مودم', 'قبض', 'مسکن',
    ],
  ],
  [
    'سلامت و درمان',
    [
      'دکتر', 'پزشک', 'داروخانه', 'دارو', 'بیمارستان', 'کلینیک', 'آزمایشگاه', 'دندانپزشک', 'دندانپزشکی',
      'ویزیت', 'درمان', 'عینک', 'سلامت', 'بیمه درمانی',
    ],
  ],
  [
    'آموزش و یادگیری',
    [
      'کتاب', 'دوره', 'دانشگاه', 'شهریه', 'مدرسه', 'کلاس', 'آموزش', 'کورس', 'سمینار', 'وبینار', 'جزوه',
    ],
  ],
  [
    'تفریح و سرگرمی',
    [
      'سینما', 'تئاتر', 'بازی', 'پلی استیشن', 'استخر', 'باشگاه', 'هتل', 'ویلا', 'کنسرت', 'شهربازی', 'تفریح', 'مسافرت',
    ],
  ],
  [
    'خرید و پوشاک',
    [
      'لباس', 'کفش', 'شلوار', 'پیراهن', 'مانتو', 'پوشاک', 'دیجی‌کالا', 'دیجیکالا', 'کیف', 'عطر', 'لوازم',
      'ایرپاد', 'گوشی', 'موبایل', 'لپ‌تاپ', 'لپتاپ', 'تبلت', 'تلویزیون', 'هدفون', 'ساعت مچی', 'کت', 'شال',
    ],
  ],
];

export function normalizeDigitsFa(text: string): string {
  return String(text || '').replace(/[۰-۹٠-٩]/g, (d) => PERSIAN_TO_LATIN_DIGITS[d] ?? d);
}

export function normalizeDateText(text: string): string {
  return String(text || '')
    .replace(/ابان/g, 'آبان')
    .replace(/دیگه/g, 'دیگر');
}

export function formatTomanFa(value: number): string {
  const latin = Math.round(value).toLocaleString('en-US').replace(/,/g, '٬');
  return latin.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

const pad2 = (n: number) => String(n).padStart(2, '0');
const toFa = (n: number) => String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export function jalaliToGregorian(jy: number, jm: number, jd: number): [number, number, number] {
  const jy2 = jy - 979;
  const jm2 = jm - 1;
  const jd2 = jd - 1;
  let jDayNo = 365 * jy2 + Math.floor(jy2 / 33) * 8 + Math.floor(((jy2 % 33) + 3) / 4);
  const jdm = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
  for (let i = 0; i < jm2; i++) jDayNo += jdm[i];
  jDayNo += jd2;
  let gDayNo = jDayNo + 79;
  let gy = 1600 + 400 * Math.floor(gDayNo / 146097);
  gDayNo %= 146097;
  let leap = true;
  if (gDayNo >= 36525) {
    gDayNo--;
    gy += 100 * Math.floor(gDayNo / 36524);
    gDayNo %= 36524;
    if (gDayNo >= 365) gDayNo++;
    else leap = false;
  }
  gy += 4 * Math.floor(gDayNo / 1461);
  gDayNo %= 1461;
  if (gDayNo >= 366) {
    leap = false;
    gDayNo--;
    gy += Math.floor(gDayNo / 365);
    gDayNo %= 365;
  }
  const gmd = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  while (gm < 12 && gDayNo >= gmd[gm]) {
    gDayNo -= gmd[gm];
    gm++;
  }
  return [gy, gm + 1, gDayNo + 1];
}

export function gregorianToJalali(gy: number, gm: number, gd: number): [number, number, number] {
  const cum = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  const gy2 = gy - 1600;
  const gm2 = gm - 1;
  const gd2 = gd - 1;
  let gDayNo =
    365 * gy2 + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400);
  gDayNo += cum[gm2] + gd2;
  if (gm2 > 1 && ((gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0)) gDayNo++;
  let jDayNo = gDayNo - 79;
  const jNp = Math.floor(jDayNo / 12053);
  jDayNo %= 12053;
  let jy = 979 + 33 * jNp + 4 * Math.floor(jDayNo / 1461);
  jDayNo %= 1461;
  if (jDayNo >= 366) {
    jy += Math.floor((jDayNo - 1) / 365);
    jDayNo = (jDayNo - 1) % 365;
  }
  const jdm = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
  let jm = 0;
  while (jm < 11 && jDayNo >= jdm[jm]) {
    jDayNo -= jdm[jm];
    jm++;
  }
  return [jy, jm + 1, jDayNo + 1];
}

export function tehranToday(referenceDate: Date = new Date()): [number, number, number] {
  const iso = referenceDate.toLocaleDateString('en-CA', { timeZone: 'Asia/Tehran' });
  const [y, m, d] = iso.split('-').map(Number);
  return [y, m, d];
}

export function fromGregorian(gy: number, gm: number, gd: number): { iso: string; jalaliLabel: string } {
  const [jy, jm, jd] = gregorianToJalali(gy, gm, gd);
  return {
    iso: `${gy}-${pad2(gm)}-${pad2(gd)}`,
    jalaliLabel: `${toFa(jd)} ${JALALI_MONTHS[jm - 1]} ${toFa(jy)}`,
  };
}

export function shiftDays(gy: number, gm: number, gd: number, delta: number): [number, number, number] {
  const d = new Date(Date.UTC(gy, gm - 1, gd));
  d.setUTCDate(d.getUTCDate() + delta);
  return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
}

export function todayInfo(referenceDate: Date = new Date()): { iso: string; jalaliLabel: string } {
  const [y, m, d] = tehranToday(referenceDate);
  return fromGregorian(y, m, d);
}

/**
 * Reads dates from natural Persian expressions:
 * امروز، دیروز، پریروز، فردا، پس‌فردا، «۱۰ روز دیگر»، «۶ ماه آینده»، «25 مهر 1405»، «1405-08-25» or «2026-12-03».
 */
export function parseDateFromText(
  raw: string,
  referenceDate: Date = new Date()
): { iso: string; jalaliLabel: string; matched: string } | null {
  const text = normalizeDateText(normalizeDigitsFa(raw));
  const [ty, tm, td] = tehranToday(referenceDate);

  // Relative future offsets: e.g. "10 روز دیگر", "6 ماه آینده", "2 هفته بعد"
  const offsetMatch = text.match(/(\d+|یک|یه|دو|سه|چهار|پنج|شش|شیش)\s*(روز|هفته|ماه|سال)\s*(?:دیگر|آینده|بعد)/);
  if (offsetMatch) {
    const rawCount = offsetMatch[1];
    const count = /^\d+$/.test(rawCount)
      ? Number(rawCount)
      : PERSIAN_NUMBER_WORDS[rawCount] ?? 1;
    const unit = offsetMatch[2];
    const days =
      unit === 'روز'
        ? count
        : unit === 'هفته'
        ? count * 7
        : unit === 'ماه'
        ? count * 30
        : count * 365;
    const [y, m, d] = shiftDays(ty, tm, td, days);
    return { ...fromGregorian(y, m, d), matched: offsetMatch[0] };
  }

  if (/ماه\s*(?:آینده|بعد)/.test(text)) {
    const m = text.match(/ماه\s*(?:آینده|بعد)/)!;
    const [y, mo, d] = shiftDays(ty, tm, td, 30);
    return { ...fromGregorian(y, mo, d), matched: m[0] };
  }
  if (/هفته\s*(?:آینده|بعد)/.test(text)) {
    const m = text.match(/هفته\s*(?:آینده|بعد)/)!;
    const [y, mo, d] = shiftDays(ty, tm, td, 7);
    return { ...fromGregorian(y, mo, d), matched: m[0] };
  }
  if (/سال\s*(?:آینده|بعد)/.test(text)) {
    const m = text.match(/سال\s*(?:آینده|بعد)/)!;
    const [y, mo, d] = shiftDays(ty, tm, td, 365);
    return { ...fromGregorian(y, mo, d), matched: m[0] };
  }

  const relative = text.match(/(پس‌فردا|پس\s+فردا|فردا|پریروز|دیروز|امروز)/);
  if (relative) {
    const token = relative[1].replace(/\s+/g, '');
    const delta =
      token === 'امروز'
        ? 0
        : token === 'دیروز'
        ? -1
        : token === 'پریروز'
        ? -2
        : token === 'فردا'
        ? 1
        : 2;
    const [y, m, d] = shiftDays(ty, tm, td, delta);
    return { ...fromGregorian(y, m, d), matched: relative[1] };
  }

  const named = text.match(
    /(\d{1,2})\s*(فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)(?:\s*(\d{2,4}))?/
  );
  if (named) {
    const jd = Number(named[1]);
    const jm = JALALI_MONTHS.indexOf(named[2]) + 1;
    let jy = named[3] ? Number(named[3]) : gregorianToJalali(ty, tm, td)[0];
    if (jy < 100) jy += 1400;
    if (jy < 1300) jy = gregorianToJalali(ty, tm, td)[0];
    const [gy, gm, gd] = jalaliToGregorian(jy, jm, jd);
    return { ...fromGregorian(gy, gm, gd), matched: named[0] };
  }

  const numeric = text.match(/(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})/);
  if (numeric) {
    const y = Number(numeric[1]);
    const m = Number(numeric[2]);
    const d = Number(numeric[3]);
    if (m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      if (y < 1700) {
        const [gy, gm, gd] = jalaliToGregorian(y, m, d);
        return { ...fromGregorian(gy, gm, gd), matched: numeric[0] };
      }
      return { ...fromGregorian(y, m, d), matched: numeric[0] };
    }
  }
  return null;
}

/**
 * Parses amounts in Toman from Persian text or formatted strings:
 * "50 میلیون", "۵۰ میلیونی", "2.5 میلیون", "50 هزار تومنی", "50,000,000 تومان", "500000 ریال" (-> 50000),
 * or simple Persian number words ("پنجاه میلیون", "نیم میلیون", "دویست هزار").
 */
export function parseFlexibleAmount(input: string | number | null | undefined): number {
  if (typeof input === 'number') {
    return Number.isFinite(input) && input > 0 ? Math.round(input) : 0;
  }
  if (!input || typeof input !== 'string') return 0;

  let text = normalizeDateText(normalizeDigitsFa(input))
    .replace(/ملیون/g, 'میلیون')
    .replace(/تومنی|تومانی/g, 'تومان')
    .replace(/تومن/g, 'تومان');

  // Remove dates before scanning numbers so "1405-08-25" or "10 روز دیگر" aren't treated as amounts
  const dateMatch = parseDateFromText(text);
  if (dateMatch?.matched) {
    text = text.replace(normalizeDateText(dateMatch.matched), ' ');
  }

  // 1. Compound e.g. "1 میلیون و 500 هزار"
  const compoundMatch = text.match(/(\d+(?:[.,٬،]\d+)?)\s*(?:میلیارد|میلیون|میلیونی)\s*و\s*(\d+(?:[.,٬،]\d+)?)\s*(?:هزار|هزاری)/);
  if (compoundMatch) {
    const major = Number(compoundMatch[1].replace(/[٬،]/g, '').replace(',', '.'));
    const minor = Number(compoundMatch[2].replace(/[٬،]/g, '').replace(',', '.'));
    if (Number.isFinite(major) && Number.isFinite(minor)) {
      const majorMult = /میلیارد/.test(compoundMatch[0]) ? 1_000_000_000 : 1_000_000;
      return Math.round(major * majorMult + minor * 1_000);
    }
  }

  // 2. Numeric values with units (prefer first number with explicit unit)
  const pattern = /(\d+(?:[.,٬،]\d+)*)\s*(میلیارد|میلیونی|میلیون|هزاری|هزار|ک|k)?/gi;
  let firstBare: number | null = null;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    const rawNum = match[1];
    // Handle thousand-separated integers ("50,000,000" or "50٬000") vs decimals ("2.5" or "2,5")
    const cleanedNum = /^\d{1,3}(?:[,٬،]\d{3})+$/.test(rawNum)
      ? rawNum.replace(/[,٬،]/g, '')
      : rawNum.replace(/[٬،]/g, '').replace(',', '.');
    const base = Number(cleanedNum);
    if (!Number.isFinite(base) || base <= 0) continue;

    const unitToken = (match[2] || '').toLowerCase();
    const multiplier =
      unitToken === 'میلیارد'
        ? 1_000_000_000
        : unitToken === 'میلیون' || unitToken === 'میلیونی'
        ? 1_000_000
        : unitToken === 'هزار' || unitToken === 'هزاری' || unitToken === 'ک' || unitToken === 'k'
        ? 1_000
        : 1;

    const after = text.slice(match.index + match[0].length);
    const isRial = /^\s*ریال/.test(after);
    const isToman = /^\s*(تومان)/.test(after);

    if (multiplier > 1) {
      const val = base * multiplier;
      return Math.round(isRial ? val / 10 : val);
    }
    if (isRial) {
      return Math.max(1, Math.round(base / 10));
    }
    if (isToman) {
      return Math.round(base);
    }
    if (firstBare === null && base >= 100) {
      firstBare = Math.round(base);
    }
  }

  if (firstBare !== null) return firstBare;

  // 3. Persian word amounts: e.g. "پنجاه میلیون", "نیم میلیون", "دویست هزار", "یه میلیون"
  const wordRegex =
    /(?:^|\s)(نیم|یک|یه|دو|سه|چهار|پنج|شش|شیش|هفت|هشت|نه|ده|یازده|دوازده|سیزده|چهارده|پانزده|پونزده|شانزده|شونزده|هفده|هجده|نوزده|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود|صد|یکصد|دویست|سیصد|چهارصد|پانصد|پونصد|ششصد|هفتصد|هشتصد|نهصد)\s*(میلیارد|میلیون|میلیونی|هزار|هزاری)(?=$|[\s،,.!؟?])/;
  const wordMatch = text.match(wordRegex);
  if (wordMatch) {
    const wVal = PERSIAN_NUMBER_WORDS[wordMatch[1]];
    if (wVal) {
      const mult =
        wordMatch[2] === 'میلیارد'
          ? 1_000_000_000
          : wordMatch[2].startsWith('میلیون')
          ? 1_000_000
          : 1_000;
      const isRialAfter = /^\s*ریال/.test(text.slice((wordMatch.index ?? 0) + wordMatch[0].length));
      const total = wVal * mult;
      return Math.round(isRialAfter ? total / 10 : total);
    }
  }

  return 0;
}

/**
 * Classifies natural Persian text as 'income' or 'expense' accurately without letting
 * idioms like "انجام دادم" or "بهم حقوق دادن" misclassify income as expense.
 */
export function detectTransactionType(rawText: string): TransactionType {
  const text = normalizeDigitsFa(rawText)
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Idioms like "انجام دادم" / "قرار دادم" / "توضیح دادم" are NOT payment verbs.
  const scrubbedForExpense = text
    .replace(/(?:انجام|قرار|توضیح|خبر|نشان|نشون|ادامه|پایان)\s*دادم/g, ' ')
    .replace(/(?:بهم|به\s+من|بهش|برام|برای\s+من|دستم|حسابم)\s+[^\n.،]*?(?:^|\s)(?:دادن|دادند|رسید|اومد|آمد|شد)/g, ' ');

  // Explicit outgoing salary payment to employees vs receiving salary
  const payingSalaryOut = /(?:پرداخت\s+حقوق|حقوق\s+(?:کارمند|کارگر|منشی|پرسنل|همکار)|حقوق(?:ش|شون|شان)?\s+(?:رو\s*)?دادم)/.test(
    scrubbedForExpense
  );

  const hasStrongIncome =
    /(?:^|\s)(?:درآمد|واریز(?:ی|شد|\s+شد)?|دستمزد|پاداش|عیدی|اضافه\s*کار|کارمزد|فروختم|دریافت\s*کردم|گرفتم|تسویه\s*(?:شد|کردن|برام)|حقوق(?:\s*(?:دادن|دادند|گرفتم|پروژه|ماهانه|ماهیانه|ثابت))?|سود\s*(?:بانکی|سهام|بورس|سپرده|فروش|سرمایه)|پروژه\s*انجام\s*دادم|بهم\s+.*(?:دادن|دادند|پول\s*داد|حقوق\s*داد))(?=$|[\s،,.!؟?])/.test(
      text
    );

  const hasExplicitExpense =
    payingSalaryOut ||
    /(?:^|\s)(?:هزینه|خرج|خرید(?:م|ه|اری)?|پرداخت(?:\s*کردم|\s*شد|\s*بابت)?|پول\s*دادم|دادم\s*(?:به|بابت|برای)|کرایه|قبض|قسط|جریمه|شارژ\s*(?:ساختمان|سیم)|اسنپ\s*(?:گرفتم|رفتم|زدم)|بنزین\s*(?:زدم|خریدم))(?=$|[\s،,.!؟?])/.test(
      scrubbedForExpense
    );

  if (hasStrongIncome && !hasExplicitExpense) {
    return 'income';
  }
  if (hasStrongIncome && !payingSalaryOut && /درآمد|بهم\s+.*دادن|حقوق\s*دادن|حقوق\s*پروژه/.test(text)) {
    return 'income';
  }
  return 'expense';
}

const LEGACY_CATEGORY_MAP: Array<[RegExp, TransactionCategory]> = [
  [/خوراک|رستوران|غذا/, 'خوراک و غذا'],
  [/حمل\s*و\s*نقل|حمل‌ونقل|خودرو/, 'حمل و نقل'],
  [/مسکن|اجاره|قبوض|قبض|شارژ/, 'مسکن و قبوض'],
  [/سلامت|درمان/, 'سلامت و درمان'],
  [/آموزش|کتاب|یادگیری/, 'آموزش و یادگیری'],
  [/تفریح|سرگرمی/, 'تفریح و سرگرمی'],
  [/خرید|پوشاک/, 'خرید و پوشاک'],
  [/حقوق|دستمزد|فروش|هدیه|پاداش/, 'حقوق و دستمزد'],
  [/سرمایه/, 'سرمایه‌گذاری'],
];

export function normalizeAppCategory(categoryName: unknown, type: TransactionType): TransactionCategory {
  const validList = type === 'income' ? CANONICAL_INCOME_CATEGORIES : CANONICAL_EXPENSE_CATEGORIES;
  if (typeof categoryName === 'string' && categoryName.trim()) {
    const clean = categoryName.trim();
    const exact = validList.find((c) => c === clean);
    if (exact) return exact;

    for (const [pattern, mapped] of LEGACY_CATEGORY_MAP) {
      if (pattern.test(clean) && validList.includes(mapped)) {
        return mapped;
      }
    }
  }
  return 'سایر';
}

export function detectCategory(rawText: string, type: TransactionType): TransactionCategory {
  const text = normalizeDigitsFa(rawText).replace(/\u200c/g, ' ').toLowerCase();
  if (type === 'income') {
    if (/حقوق|دستمزد|اضافه\s*کار|کارمزد|پروژه|فریلنس|پاداش|عیدی|فروش/.test(text)) {
      return 'حقوق و دستمزد';
    }
    if (/سود|سهام|بورس|طلا|سکه|سپرده|صندوق|دلار|تتر|ارز/.test(text)) {
      return 'سرمایه‌گذاری';
    }
    return 'سایر';
  }

  for (const [category, words] of CATEGORY_KEYWORDS) {
    if (words.some((w) => text.includes(w.replace(/\u200c/g, ' ')))) {
      return category;
    }
  }
  return 'سایر';
}

const STOP_WORDS = new Set([
  'ببین', 'ببینید', 'سلام', 'آقا', 'داداش', 'لطفا', 'لطفاً', 'برام', 'برایم', 'واسم', 'بهم', 'بهش',
  'من', 'تو', 'ما', 'شما', 'یه', 'یک', 'دونه', 'عدد', 'دارم', 'میخوام', 'می‌خوام',
  'ثبت', 'کن', 'کنید', 'بنویس', 'اضافه', 'ایجاد', 'تنظیم', 'حساب', 'بزن',
  'تراکنش', 'هزینه', 'خرج', 'درآمد', 'مبلغ', 'مبلغش', 'اسم', 'اسمش', 'نام', 'نامش', 'عنوان', 'عنوانش',
  'تاریخش', 'تاریخ', 'امروز', 'دیروز', 'پریروز', 'فردا', 'در', 'به', 'را', 'رو', 'برای', 'بابت', 'از', 'با', 'این', 'و',
  'دسته', 'دسته‌ی', 'دستهٔ', 'انجام', 'دادم', 'دادن', 'دادند', 'گرفتم', 'کردم', 'شد', 'شده', 'است', 'هست',
  'میلیون', 'میلیونی', 'ملیون', 'میلیارد', 'هزار', 'هزاری', 'تومان', 'تومانی', 'تومن', 'تومنی', 'ریال',
  'پولی', 'حسابم', 'احمق', 'چندبوم',
]);

/**
 * Extracts a concise, natural Persian title from noisy conversational input.
 * e.g. "ببین من یه دونه درآمد دارم اسمش حقوق پروژه ۵۰ میلیون تاریخ امروز" -> "حقوق پروژه"
 *      "تراکنش خرید لیمو ۵۰ هزار تومان" -> "خرید لیمو"
 */
export function cleanPersonalDescription(raw: string, matchedDate?: string): string {
  let text = normalizeDateText(normalizeDigitsFa(raw))
    .replace(/ملیون/g, 'میلیون')
    .replace(/تومنی|تومانی/g, 'تومان')
    .replace(/تومن/g, 'تومان');

  if (matchedDate) {
    text = text.replace(normalizeDateText(matchedDate), ' ');
  }

  // Prefer explicit naming clause when present: "اسمش X", "به اسم X", "به عنوان X", "بابت X"
  const namedMatch = text.match(
    /(?:به\s*اسم|با\s*اسم|اسمش|به\s*نام|نامش|عنوانش|به\s*عنوان|بابت)\s+([^\n.!؟?،,]+?)(?=\s+(?:و\s+)?(?:مبلغ|به\s*مبلغ|با\s*مبلغ|تاریخ|تاریخش|در\s*دسته|\d|امروز|دیروز|ثبت|میلیون|میلیارد|هزار|تومان|ریال)|$)/
  );
  if (namedMatch?.[1]) {
    const extracted = stripNoiseWords(namedMatch[1]);
    if (extracted.length >= 2) {
      return deduplicateAdjacentWords(extracted).slice(0, 100);
    }
  }

  // Strip numeric/word amounts and noise
  text = text
    .replace(
      /(?:به\s*مبلغ|با\s*مبلغ|مبلغ)?\s*\d+(?:[.,٬،]\d+)*\s*(?:میلیارد|میلیونی|میلیون|هزاری|هزار|ک|k)?\s*(?:تومان|ریال)?/gi,
      ' '
    )
    .replace(
      /(?:^|\s)(?:نیم|یک|یه|دو|سه|چهار|پنج|شش|شیش|هفت|هشت|نه|ده|بیست|سی|چهل|پنجاه|شصت|هفتاد|هشتاد|نود|صد|دویست|سیصد|چهارصد|پانصد|پونصد)\s*(?:میلیارد|میلیون|میلیونی|هزار|هزاری)\s*(?:تومان|ریال)?(?=$|[\s،,.!؟?])/g,
      ' '
    );

  // Preserve "خرید <item>" if user literally wrote a purchase of an item
  const purchaseMatch = text.match(/(?:^|\s)خرید\s+([^\n.!؟?،,]+)/);
  if (purchaseMatch?.[1]) {
    const cleanedItem = stripNoiseWords(purchaseMatch[1]);
    if (cleanedItem.length >= 2) {
      return deduplicateAdjacentWords(`خرید ${cleanedItem}`).slice(0, 100);
    }
  }

  const cleaned = deduplicateAdjacentWords(stripNoiseWords(text));
  return cleaned.slice(0, 100);
}

function stripNoiseWords(fragment: string): string {
  return fragment
    .split(/\s+/)
    .map((w) => w.replace(/^[.!؟?،,:؛«»"']+|[.!؟?،,:؛«»"']+$/g, ''))
    .filter((w) => w && !STOP_WORDS.has(w) && !/^\d+$/.test(w))
    .join(' ')
    .trim();
}

function deduplicateAdjacentWords(text: string): string {
  const words = text.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  for (const w of words) {
    if (out.length === 0 || out[out.length - 1] !== w) {
      out.push(w);
    }
  }
  // Remove redundant leading phrase repetition if same 2-word phrase appears twice (e.g. "حقوق پروژه حقوق پروژه")
  if (out.length >= 4 && out.length % 2 === 0) {
    const half = out.length / 2;
    const first = out.slice(0, half).join(' ');
    const second = out.slice(half).join(' ');
    if (first === second) return first;
  }
  return out.join(' ');
}

export function shouldUseAdvisorMode(
  message: string,
  explicitMode?: 'agent' | 'advisor' | 'group_advisor'
): boolean {
  if (explicitMode === 'advisor' || explicitMode === 'group_advisor') return true;
  if (explicitMode === 'agent') {
    // Only auto-route to advisor if it's purely analytical/advisory and NOT a creation/transaction command
    const trimmed = normalizeDigitsFa(message).trim();
    const hasAdvisoryPattern = /تحلیل|مشاوره|پیش‌بینی|وضعیت کلی|بررسی بودجه|سناریو|بخرم یا نه|چیکار بکنم|چکار کنم/.test(
      trimmed
    );
    const hasWriteIntent =
      /(?:^|\s)(?:ثبت|ایجاد|بساز|بنویس|اضافه کن|تنظیم کن|بزن)(?=$|[\s،,.!؟?])/.test(trimmed) ||
      (/(?:^|\s)(?:هدف مالی|یادآور|گروه دنگ|تراکنش|درآمد|خرید)(?=$|[\s،,.!؟?])/.test(trimmed) && parseFlexibleAmount(trimmed) > 0);
    return hasAdvisoryPattern && !hasWriteIntent;
  }
  return false;
}

export interface DeterministicTransactionMatch {
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  description: string;
  dateIso: string;
  jalaliLabel: string;
  reply: string;
}

export function detectTransactionIntent(
  message: string,
  referenceDate: Date = new Date()
): DeterministicTransactionMatch | null {
  const normalized = normalizeDigitsFa(message).replace(/\u200c/g, ' ').trim();
  if (!normalized) return null;

  // Never intercept questions, financial analysis, goals, reminders, or dong group actions
  if (/[؟?]/.test(normalized)) return null;
  if (/(?:^|\s)(?:بخرم یا نه|تحلیل|مشاوره|پیش‌بینی|سناریو|گروه دنگ|دنگ|هدف مالی|هدف پس|پس‌انداز|پس انداز|یادآور|سررسید|قسط آینده)(?=$|[\s،,.!؟?])/.test(normalized)) {
    return null;
  }

  const amount = parseFlexibleAmount(normalized);
  if (amount <= 0) return null;

  const hasActionOrFinanceCue =
    /(?:ثبت|بنویس|اضافه کن|بزن|تراکنش|درآمد|حقوق|دستمزد|پاداش|عیدی|واریز|هزینه|خرج|خرید|خریدم|پرداخت|کرایه|قبض|بهم\s+.*دادن|پروژه\s*انجام\s*دادم)/.test(
      normalized
    );
  if (!hasActionOrFinanceCue) return null;

  const type = detectTransactionType(normalized);
  const dateInfo = parseDateFromText(normalized, referenceDate) ?? {
    ...todayInfo(referenceDate),
    matched: undefined as string | undefined,
  };
  let description = cleanPersonalDescription(normalized, dateInfo.matched);
  if (!description || description.length < 2) {
    if (normalized.includes('حقوق') && normalized.includes('پروژه')) description = 'حقوق پروژه';
    else if (normalized.includes('حقوق')) description = 'حقوق';
    else if (normalized.includes('پاداش')) description = 'پاداش';
    else description = type === 'income' ? 'درآمد ثبت‌شده' : 'هزینه ثبت‌شده';
  }

  const category = detectCategory(`${normalized} ${description}`, type);
  const typeLabel = type === 'income' ? 'درآمد' : 'هزینه';
  const reply = `ثبت ${typeLabel} ${formatTomanFa(amount)} تومان برای «${description}» در دسته‌ی «${category}»، تاریخ ${dateInfo.jalaliLabel}. برای ثبت، دکمه‌ی تأیید را بزنید.`;

  return {
    type,
    amount,
    category,
    description,
    dateIso: dateInfo.iso,
    jalaliLabel: dateInfo.jalaliLabel,
    reply,
  };
}
