"use client";

import { useMemo } from "react";

import BarChart from "@/src/components/ui/bar-chart";
import Card from "@/src/components/ui/card";
import DoughnutChart, { DataType } from "@/src/components/ui/doughnut-chart";
import LineChart from "@/src/components/ui/line-chart";
import { useGetPaymentsList } from "@/src/lib/hooks/payments/list/use-get-payments-list-query";
import { useGetMerchantsListQuery } from "@/src/lib/hooks/merchants/list/use-get-merchants-list-query";
import {
  getActiveMerchantCount,
  getBizTypeCounts,
  getDailyRevenueSeries,
  getDailySummary,
  getMerchantStatusDistribution,
  getMonthlySummary,
  getPaymentStatusDistribution,
} from "@/src/lib/utils/dashboard";
import {
  normalizePaymentsResponse,
  formatAmount,
} from "@/src/lib/utils/payments";
import { normalizeMerchantsResponse } from "@/src/lib/utils/merchants";

const CHART_COLORS = [
  "#4a8c68",
  "#c7c7c7",
  "#f5c79e",
  "#ec9b9b",
  "#af9fe6",
  "#97c0e6",
  "#f6eda3",
  "#6dbd8b",
];

const fallbackDoughnutData: DataType = {
  labels: ["데이터 없음"],
  datasets: [
    {
      label: "데이터 없음",
      data: [1],
      backgroundColor: ["#e5e7eb"],
      borderWidth: 1,
    },
  ],
};

const buildDoughnutData = (
  distribution: Record<string, number>,
  label: string
): DataType => {
  const entries = Object.entries(distribution);
  if (!entries.length) return fallbackDoughnutData;

  const labels = entries.map(([key]) => key);
  const data = entries.map(([, value]) => value);
  const backgroundColor = labels.map(
    (_, index) => CHART_COLORS[index % CHART_COLORS.length]
  );

  return {
    labels,
    datasets: [
      {
        label,
        data,
        backgroundColor,
        borderWidth: 1,
      },
    ],
  };
};

export default function Home() {
  const {
    data: paymentsData,
    isPending: paymentsPending,
    isError: paymentsError,
    error: paymentsErrorObj,
  } = useGetPaymentsList();
  const {
    data: merchantsData,
    isPending: merchantsPending,
    isError: merchantsError,
    error: merchantsErrorObj,
  } = useGetMerchantsListQuery();

  const payments = useMemo(
    () => normalizePaymentsResponse(paymentsData),
    [paymentsData]
  );
  const merchants = useMemo(
    () => normalizeMerchantsResponse(merchantsData),
    [merchantsData]
  );

  const monthlySummary = useMemo(() => getMonthlySummary(payments), [payments]);
  const dailySummary = useMemo(() => getDailySummary(payments), [payments]);
  const activeMerchantCount = useMemo(
    () => getActiveMerchantCount(merchants),
    [merchants]
  );
  const merchantStatusDistribution = useMemo(
    () => getMerchantStatusDistribution(merchants),
    [merchants]
  );
  const paymentStatusDistribution = useMemo(
    () => getPaymentStatusDistribution(payments),
    [payments]
  );
  const dailyRevenueSeries = useMemo(
    () => getDailyRevenueSeries(payments),
    [payments]
  );
  const bizTypeCounts = useMemo(() => getBizTypeCounts(merchants), [merchants]);

  const isLoading = paymentsPending || merchantsPending;
  const hasError = paymentsError || merchantsError;
  const errorMessage =
    (paymentsErrorObj as Error | undefined)?.message ??
    (merchantsErrorObj as Error | undefined)?.message ??
    "데이터를 불러오지 못했습니다.";

  const merchantStatusChartData = useMemo(
    () => buildDoughnutData(merchantStatusDistribution, "가맹점 상태"),
    [merchantStatusDistribution]
  );

  const paymentStatusChartData = useMemo(
    () => buildDoughnutData(paymentStatusDistribution, "결제 상태"),
    [paymentStatusDistribution]
  );

  const lineChartData = useMemo(() => {
    const labels = dailyRevenueSeries.length
      ? dailyRevenueSeries.map(
          ({ date }) => `${date.slice(5, 7)}.${date.slice(8, 10)}`
        )
      : ["-"];
    const values = dailyRevenueSeries.length
      ? dailyRevenueSeries.map(({ value }) => value)
      : [0];
    return {
      labels,
      datasets: [
        {
          label: "일별 매출",
          data: values,
          backgroundColor: "rgba(74, 140, 104, 0.2)",
          borderColor: "#4a8c68",
          tension: 0.3,
          fill: true,
        },
      ],
    };
  }, [dailyRevenueSeries]);

  const barChartData = useMemo(() => {
    const entries = Object.entries(bizTypeCounts);
    const labels = entries.map(([key]) => key);
    const values = entries.map(([, value]) => value);
    const backgroundColor = labels.length
      ? labels.map((_, index) => CHART_COLORS[index % CHART_COLORS.length])
      : ["#e5e7eb"];
    return {
      labels: labels.length ? labels : ["-"],
      datasets: [
        {
          label: "업종별 건수",
          data: labels.length ? values : [0],
          backgroundColor,
        },
      ],
    };
  }, [bizTypeCounts]);

  const formatCountLabel = (count: number) => {
    return `총 ${count.toLocaleString()}건`;
  };

  if (isLoading) {
    return (
      <section className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-neutral-900">Dashboard</h1>
          <p className="font-semibold text-neutral-400">대시보드</p>
        </header>
        <div className="rounded-2xl border border-dashed border-neutral-200 bg-white px-6 py-20 text-center text-sm text-neutral-500">
          대시보드 데이터를 불러오는 중입니다...
        </div>
      </section>
    );
  }

  if (hasError) {
    return (
      <section className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-neutral-900">Dashboard</h1>
          <p className="font-semibold text-neutral-400">대시보드</p>
        </header>
        <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-20 text-center text-sm text-red-700">
          {errorMessage}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-neutral-900">Dashboard</h1>
        <p className="font-semibold text-neutral-400">대시보드</p>
      </header>

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card
              label="이번달 총 매출"
              amount={formatAmount(String(monthlySummary.amount))}
              differ={monthlySummary.amountGrowth}
              countLabel={formatCountLabel(monthlySummary.count)}
            />
            <Card
              label="오늘 총 매출"
              amount={formatAmount(String(dailySummary.amount))}
              differ={dailySummary.amountGrowth}
              countLabel={formatCountLabel(dailySummary.count)}
            />
            <Card
              label="활성 가맹점"
              amount={`${activeMerchantCount.toLocaleString()}곳`}
              countLabel={'전체 가맹점 ' + merchants.length.toLocaleString() + '곳'}
            />
          </div>
          <div className="rounded-2xl bg-white p-4">
            <LineChart
              labels={lineChartData.labels}
              datasets={lineChartData.datasets}
              title="이번달 일별 매출"
            />
          </div>
          <div className="rounded-2xl bg-white p-4">
            <BarChart
              labels={barChartData.labels}
              datasets={barChartData.datasets}
              title="업종별 결제 건수"
            />
          </div>
        </div>
        <div className="w-full space-y-4 lg:w-72">
          <DoughnutChart data={merchantStatusChartData} label="가맹점 상태" />
          <DoughnutChart data={paymentStatusChartData} label="결제 상태" />
        </div>
      </div>
    </section>
  );
}
