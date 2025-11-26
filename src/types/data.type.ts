import type { ListProps } from "./list.type";

export const PAYMENT_STATUS_CODES = ["PENDING", "SUCCESS", "FAILED", "CANCELLED"] as const;
export type PaymentStatusCode = (typeof PAYMENT_STATUS_CODES)[number];

export const MERCHANT_STATUS_CODES = ["READY", "ACTIVE", "INACTIVE", "CLOSED"] as const;
export type MerchantStatusCode = (typeof MERCHANT_STATUS_CODES)[number];

export const PAYMENT_METHOD_CODES = ["ONLINE", "DEVICE", "MOBILE", "VACT", "BILLING"] as const;
export type PaymentMethodCode = (typeof PAYMENT_METHOD_CODES)[number];

export const PAYMENT_CURRENCY_CODES = ["KRW", "USD", "EUR", "JPY", "CNY"] as const;
export type PaymentCurrencyCode = (typeof PAYMENT_CURRENCY_CODES)[number];

export type PaymentType = {
  paymentCode: string;
  mchtCode: string;
  amount: string;
  currency: string;
  payType: PaymentMethodCode;
  status: PaymentStatusCode;
  paymentAt: string;
};

export type MerchantType = {
  mchtCode: string;
  mchtName: string;
  status: MerchantStatusCode;
  bizType: string;
};

export type PaymentStatusType = {
  code: PaymentStatusCode;
  description: string;
};

export type MerchantStatusType = {
  code: MerchantStatusCode;
  description: string;
};

export type PaymentTypeOption = {
  type: PaymentMethodCode;
  description: string;
};

export type PaymentListLabels = NonNullable<ListProps<PaymentType>["labels"]>;
export type PaymentListRenderers = NonNullable<ListProps<PaymentType>["renderers"]>;
export type PaymentListFilterConfig = NonNullable<ListProps<PaymentType>["filterConfig"]>;
export type PaymentListSortableKeys = NonNullable<ListProps<PaymentType>["sortableKeys"]>;

export type MerchantListLabels = NonNullable<ListProps<MerchantType>["labels"]>;
export type MerchantListRenderers = NonNullable<ListProps<MerchantType>["renderers"]>;
export type MerchantListFilterConfig = NonNullable<ListProps<MerchantType>["filterConfig"]>;
export type MerchantListSortableKeys = NonNullable<ListProps<MerchantType>["sortableKeys"]>;
