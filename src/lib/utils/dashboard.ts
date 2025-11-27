import type { MerchantType, PaymentType } from "@/src/types/data.type";


const toDate = (input: string | Date) =>
  input instanceof Date ? input : new Date(input);

const parseAmount = (value?: string | number) => {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
};

const calculateGrowthRate = (current: number, previous: number) => {
  if (previous === 0) {
    return current === 0 ? 0 : 100;
  }
  return Number((((current - previous) / previous) * 100).toFixed(2));
};

const isSameMonth = (date: Date, reference: Date) =>
  date.getFullYear() === reference.getFullYear() &&
  date.getMonth() === reference.getMonth();

const isSameDay = (date: Date, reference: Date) =>
  isSameMonth(date, reference) && date.getDate() === reference.getDate();

const addMonths = (date: Date, months: number) => {
  const clone = new Date(date);
  clone.setMonth(clone.getMonth() + months);
  return clone;
};

const getMonthAggregate = (payments: PaymentType[], reference: Date) => {
  return payments.reduce(
    (acc, payment) => {
      const paymentDate = toDate(payment.paymentAt);
      if (!isSameMonth(paymentDate, reference)) return acc;
      acc.amount += parseAmount(payment.amount);
      acc.count += 1;
      return acc;
    },
    { amount: 0, count: 0 }
  );
};

export const getMonthlySummary = (
  payments: PaymentType[],
  referenceDate = new Date()
) => {
  const current = getMonthAggregate(payments, referenceDate);
  const previous = getMonthAggregate(payments, addMonths(referenceDate, -1));

  return {
    amount: current.amount,
    count: current.count,
    amountGrowth: calculateGrowthRate(current.amount, previous.amount),
    countGrowth: calculateGrowthRate(current.count, previous.count),
  };
};

export const getDailySummary = (
  payments: PaymentType[],
  referenceDate = new Date()
) => {
  const today = payments.reduce(
    (acc, payment) => {
      const paymentDate = toDate(payment.paymentAt);
      if (!isSameDay(paymentDate, referenceDate)) return acc;
      acc.amount += parseAmount(payment.amount);
      acc.count += 1;
      return acc;
    },
    { amount: 0, count: 0 }
  );

  const yesterdayDate = new Date(referenceDate);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);

  const yesterday = payments.reduce(
    (acc, payment) => {
      const paymentDate = toDate(payment.paymentAt);
      if (!isSameDay(paymentDate, yesterdayDate)) return acc;
      acc.amount += parseAmount(payment.amount);
      acc.count += 1;
      return acc;
    },
    { amount: 0, count: 0 }
  );

  return {
    amount: today.amount,
    count: today.count,
    amountGrowth: calculateGrowthRate(today.amount, yesterday.amount),
    countGrowth: calculateGrowthRate(today.count, yesterday.count),
  };
};

export const getActiveMerchantCount = (merchants: MerchantType[]) => {
  return merchants.filter((merchant) => merchant.status === "ACTIVE").length;
};

export const getMerchantStatusDistribution = (merchants: MerchantType[]) => {
  return merchants.reduce<Record<string, number>>((acc, merchant) => {
    acc[merchant.status] = (acc[merchant.status] ?? 0) + 1;
    return acc;
  }, {});
};

export const getPaymentStatusDistribution = (payments: PaymentType[]) => {
  return payments.reduce<Record<string, number>>((acc, payment) => {
    acc[payment.status] = (acc[payment.status] ?? 0) + 1;
    return acc;
  }, {});
};

export const getDailyRevenueSeries = (
  payments: PaymentType[],
  referenceDate = new Date()
) => {
  const seriesMap = payments.reduce<Record<string, number>>((acc, payment) => {
    const paymentDate = toDate(payment.paymentAt);
    if (!isSameMonth(paymentDate, referenceDate)) return acc;

    const key = paymentDate.toISOString().slice(0, 10);
    acc[key] = (acc[key] ?? 0) + parseAmount(payment.amount);
    return acc;
  }, {});

  return Object.entries(seriesMap)
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([date, value]) => ({ date, value }));
};

export const getBizTypeCounts = (merchants: MerchantType[]) => {
  return merchants.reduce<Record<string, number>>((acc, merchant) => {
    if (!merchant.bizType) return acc;
    acc[merchant.bizType] = (acc[merchant.bizType] ?? 0) + 1;
    return acc;
  }, {});
};
