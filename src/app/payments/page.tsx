"use client";

import List from "../../components/layout/list";
import { useGetPaymentsList } from "../../lib/hooks/payments/list/use-get-payments-list-query";
import {
  formatAmount,
  formatDateTime,
  normalizePaymentsResponse,
} from "../../lib/utils/payments";
import {
  PAYMENT_CURRENCY_CODES,
  PAYMENT_METHOD_CODES,
  PAYMENT_STATUS_CODES,
  type PaymentListFilterConfig,
  type PaymentListLabels,
  type PaymentListRenderers,
  type PaymentListSortableKeys,
} from "../../types/data.type";

const paymentLabels: PaymentListLabels = {
  paymentCode: "결제 코드",
  mchtCode: "가맹점 코드",
  amount: "결제 금액",
  currency: "통화",
  payType: "결제 수단",
  status: "결제 상태",
  paymentAt: "결제 일시",
};

const paymentRenderers: PaymentListRenderers = {
  amount: (value, row) => (
    <span className="font-semibold text-neutral-900">
      {formatAmount((value as string) ?? "", row.currency)}
    </span>
  ),
  paymentAt: (value) => (
    <span className="text-neutral-600">
      {formatDateTime((value as string) ?? "")}
    </span>
  ),
  status: (value) => (
    <span
      className={`inline-flex items-center rounded-full ${
        value === "SUCCESS"
          ? "bg-blue-100"
          : value === "CANCELLED"
          ? "bg-neutral-200"
          : value === "PENDING"
          ? "bg-amber-100"
          : "bg-red-100"
      } px-2 py-0.5 text-xs font-semibold text-neutral-700`}
    >
      {(value as string) ?? "-"}
    </span>
  ),
};

const paymentFilterConfig: PaymentListFilterConfig = {
  payType: PAYMENT_METHOD_CODES,
  status: PAYMENT_STATUS_CODES,
  currency: PAYMENT_CURRENCY_CODES

};

const paymentSortableKeys: PaymentListSortableKeys = [
  "paymentCode",
  "mchtCode",
  "amount",
  "paymentAt",
];

const PaymentsPage = () => {
  const { data, isPending, isError, error, refetch } = useGetPaymentsList();

  const payments = normalizePaymentsResponse(data);

  return (
    <section className="space-y-6 px-4 py-6 md:px-8">
      <header className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-2xl font-semibold text-neutral-900">거래 내역</h1>
        </div>
      </header>

      {isPending ? (
        <div className="rounded-2xl border border-dashed border-neutral-200 bg-white px-6 py-12 text-center text-sm text-neutral-500">
          정산 데이터를 불러오는 중입니다...
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-sm text-red-700">
          데이터를 불러오지 못했습니다.{" "}
          <span className="block text-xs text-red-500">
            {(error as Error)?.message ?? "잠시 후 다시 시도해주세요."}
          </span>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
          >
            다시 시도
          </button>
        </div>
      ) : (
        <List
          data={payments}
          labels={paymentLabels}
          renderers={paymentRenderers}
          filterConfig={paymentFilterConfig}
          sortableKeys={paymentSortableKeys}
          searchable
          searchPlaceholder="결제 코드, 가맹점 코드, 금액 등을 검색하세요."
          rowKey={(row) => row.paymentCode}
          emptyMessage="조건에 맞는 결제 내역이 없습니다."
        />
      )}
    </section>
  );
};

export default PaymentsPage;
