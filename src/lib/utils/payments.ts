import type { PaymentType } from "../../types/data.type";

export const normalizePaymentsResponse = (raw: unknown): PaymentType[] => {
  if (Array.isArray(raw)) {
    return raw as PaymentType[];
  }

  if (
    raw &&
    typeof raw === "object" &&
    Array.isArray((raw as { data?: unknown }).data)
  ) {
    return (raw as { data: PaymentType[] }).data;
  }

  return [];
};

export const formatAmount = (amount: string, currency?: string) => {
  
  if (!amount) return "-";

  const numeric = Number(amount);
  if (Number.isNaN(numeric)) {
    return `${amount}${currency ? ` ${currency}` : ""}`;
  }

  try {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: currency || "KRW",
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    }).format(numeric);
  } catch {
    return `${numeric.toLocaleString("ko-KR")}${
      currency ? ` ${currency}` : ""
    }`;
  }
};

export const formatDateTime = (value: string) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
};
