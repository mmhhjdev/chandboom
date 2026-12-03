import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanPersonalDescription,
  detectCategory,
  detectTransactionIntent,
  detectTransactionType,
  normalizeAppCategory,
  parseDateFromText,
  parseFlexibleAmount,
  shouldUseAdvisorMode,
} from '../src/utils/aiNlu.ts';

test('parses informal Persian amounts, suffixes, word numbers, and Rials', () => {
  assert.equal(parseFlexibleAmount('خرید لیمو ۵۰ هزار تومان'), 50_000);
  assert.equal(parseFlexibleAmount('درآمد ۵۰ میلیون حقوق پروژه'), 50_000_000);
  assert.equal(parseFlexibleAmount('درآمد ۵۰ میلیونی برای حقوق پروژه'), 50_000_000);
  assert.equal(parseFlexibleAmount('خرید قهوه 85 هزار تومنی'), 85_000);
  assert.equal(parseFlexibleAmount('خرید 2.5 میلیون تومانی'), 2_500_000);
  assert.equal(parseFlexibleAmount('پرداخت ۵۰۰,۰۰۰ ریال بابت قبض'), 50_000);
  assert.equal(parseFlexibleAmount('درآمد پنجاه میلیون تومان'), 50_000_000);
  assert.equal(parseFlexibleAmount('هزینه دویست هزار تومان'), 200_000);
  assert.equal(parseFlexibleAmount('۱ میلیون و ۵۰۰ هزار تومان'), 1_500_000);
});

test('never misclassifies income containing انجام دادم or بهم دادن as expense', () => {
  assert.equal(
    detectTransactionType('من امروز یه دونه پروژه انجام دادم بهم ۵۰ میلیون حقوق دادن درآمد ۵۰ میلیون حقوق پروژه ثبت کن'),
    'income'
  );
  assert.equal(detectTransactionType('پروژه انجام دادم بهم ۵۰ میلیون حقوق دادن'), 'income');
  assert.equal(detectTransactionType('ببین من یه دونه درآمد دارم اسمش حقوق پروژه ۵۰ میلیون تاریخ امروز'), 'income');
  assert.equal(detectTransactionType('درآمد ۵۰ میلیون حقوق پروژه'), 'income');
  assert.equal(detectTransactionType('درآمد ۵۰ میلیونی برای حقوق پروژه'), 'income');
  assert.equal(detectTransactionType('برام یه دونه درآمد ثبت کن به اسم حقوق پروژه و مبلغ ۵۰ میلیون تومان'), 'income');

  // Outgoing salary payment IS still an expense
  assert.equal(detectTransactionType('پرداخت حقوق کارمند ۱۵ میلیون تومان'), 'expense');
  assert.equal(detectTransactionType('تراکنش خرید لیمو ۵۰ هزار تومان'), 'expense');
});

test('extracts clean titles without pronouns, command fillers, or duplicate words', () => {
  assert.equal(
    cleanPersonalDescription('ببین من یه دونه درآمد دارم اسمش حقوق حقوق پروژه ۵۰ میلیون تاریخ امروز', 'امروز'),
    'حقوق پروژه'
  );
  assert.equal(
    cleanPersonalDescription('برام یه دونه درآمد ثبت کن به اسم حقوق پروژه و مبلغ ۵۰ میلیون تومان'),
    'حقوق پروژه'
  );
  assert.equal(
    cleanPersonalDescription('درآمد ۵۰ میلیونی برای حقوق پروژه'),
    'حقوق پروژه'
  );
  assert.equal(
    cleanPersonalDescription('تراکنش خرید لیمو ۵۰ هزار تومان'),
    'خرید لیمو'
  );
});

test('categorizes everyday produce, groceries, and project income accurately', () => {
  assert.equal(detectCategory('خرید لیمو ۵۰ هزار تومان', 'expense'), 'خوراک و غذا');
  assert.equal(detectCategory('خرید شیر و نان ۳۰ هزار تومان', 'expense'), 'خوراک و غذا');
  assert.equal(detectCategory('پروژه انجام دادم بهم ۵۰ میلیون حقوق دادن', 'income'), 'حقوق و دستمزد');
  assert.equal(normalizeAppCategory('خوراک و رستوران', 'expense'), 'خوراک و غذا');
});

test('handles all user-reported real chat phrases end-to-end via deterministic intent', () => {
  const ref = new Date('2026-12-03T10:00:00Z');

  const lemon = detectTransactionIntent('برام یه دونه تراکنش ثبت کن تراکنش خرید لیمو ۵۰ هزار تومان', ref);
  assert.ok(lemon);
  assert.equal(lemon.type, 'expense');
  assert.equal(lemon.amount, 50_000);
  assert.equal(lemon.category, 'خوراک و غذا');
  assert.equal(lemon.description, 'خرید لیمو');

  const colloquialIncome1 = detectTransactionIntent('پروژه انجام دادم بهم ۵۰ میلیون حقوق دادن', ref);
  assert.ok(colloquialIncome1);
  assert.equal(colloquialIncome1.type, 'income');
  assert.equal(colloquialIncome1.amount, 50_000_000);
  assert.equal(colloquialIncome1.category, 'حقوق و دستمزد');

  const colloquialIncome2 = detectTransactionIntent(
    'ببین من یه دونه درآمد دارم اسمش حقوق حقوق پروژه ۵۰ میلیون تاریخ امروز',
    ref
  );
  assert.ok(colloquialIncome2);
  assert.equal(colloquialIncome2.type, 'income');
  assert.equal(colloquialIncome2.amount, 50_000_000);
  assert.equal(colloquialIncome2.category, 'حقوق و دستمزد');
  assert.equal(colloquialIncome2.description, 'حقوق پروژه');

  const shortIncome = detectTransactionIntent('درآمد ۵۰ میلیونی برای حقوق پروژه', ref);
  assert.ok(shortIncome);
  assert.equal(shortIncome.type, 'income');
  assert.equal(shortIncome.amount, 50_000_000);
  assert.equal(shortIncome.description, 'حقوق پروژه');
});

test('resolves relative future dates and preserves agent mode for goals with آینده', () => {
  const ref = new Date('2026-12-03T10:00:00Z');
  const in10Days = parseDateFromText('۱۰ روز دیگر', ref);
  assert.equal(in10Days?.iso, '2026-12-13');

  const in6Months = parseDateFromText('۶ ماه آینده', ref);
  assert.equal(in6Months?.iso, '2027-06-01');

  // Must stay in agent mode so goals & reminders aren't routed into non-action advisor mode!
  assert.equal(
    shouldUseAdvisorMode('هدف مالی خرید لپ‌تاپ به مبلغ ۴۰ میلیون تومان برای ۶ ماه آینده ایجاد کن', 'agent'),
    false
  );
  assert.equal(
    shouldUseAdvisorMode('برام تحلیل کن که تا چند ماه آینده میتونم چیکار بکنم', 'agent'),
    true
  );
});
