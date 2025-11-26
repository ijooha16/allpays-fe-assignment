"use client";

import { useState } from "react";

import List from "../../components/layout/list";
import { useGetMerchantDetailsQuery } from "../../lib/hooks/merchants/details/use-get-merchant-details-query";
import { useGetMerchantsListQuery } from "../../lib/hooks/merchants/list/use-get-merchants-list-query";
import {
  normalizeMerchantDetailsResponse,
  normalizeMerchantsResponse,
} from "../../lib/utils/merchants";
import {
  MERCHANT_STATUS_CODES,
  type MerchantListFilterConfig,
  type MerchantListLabels,
  type MerchantListRenderers,
  type MerchantListSortableKeys,
  type MerchantType,
} from "../../types/data.type";
import MerchantDetailsModal from "@/src/components/ui/merchant-modal";

const merchantLabels: MerchantListLabels = {
  mchtCode: "가맹점 코드",
  mchtName: "가맹점 명",
  status: "상태",
  bizType: "업종",
};

const merchantRenderers: MerchantListRenderers = {
  status: (value) => (
    <span
      className={`inline-flex items-center rounded-full ${
        value === "ACTIVE"
          ? "bg-blue-100"
          : value === "INACTIVE"
          ? "bg-neutral-200"
          : value === "READY"
          ? "bg-amber-100"
          : "bg-red-100"
      } px-2 py-0.5 text-xs font-semibold text-neutral-700`}
    >
      {(value as string) ?? "-"}
    </span>
  ),
};

const merchantFilterConfig: MerchantListFilterConfig = {
  status: MERCHANT_STATUS_CODES,
};

const merchantSortableKeys: MerchantListSortableKeys = [
  "mchtCode",
  "mchtName",
  "bizType",
];

const MerchantsPage = () => {
  const { data, isPending, isError, error, refetch } =
    useGetMerchantsListQuery();
  const merchants = normalizeMerchantsResponse(data);

  const [selectedMerchant, setSelectedMerchant] = useState<MerchantType | null>(
    null
  );

  const selectedMchtCode = selectedMerchant?.mchtCode;

  const {
    data: merchantDetailsData,
    isPending: isDetailPending,
    isFetching: isDetailFetching,
    isError: isDetailError,
    error: detailError,
    refetch: refetchDetails,
  } = useGetMerchantDetailsQuery(selectedMchtCode);

  const merchantDetails = normalizeMerchantDetailsResponse(merchantDetailsData);
  const isDetailLoading = isDetailPending || isDetailFetching;

  const handleMerchantClick = (merchant: MerchantType) => {
    setSelectedMerchant(merchant);
  };

  const closeDetails = () => {
    setSelectedMerchant(null);
  };

  return (
    <section className="space-y-6 px-4 py-6 md:px-8">
      <header className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-2xl font-semibold text-neutral-900">가맹점</h1>
        </div>
      </header>

      <div className="flex">
        {isPending ? (
          <div className="rounded-2xl border border-dashed border-neutral-200 bg-white px-6 py-12 text-center text-sm text-neutral-500">
            가맹점 데이터를 불러오는 중입니다...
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
            data={merchants}
            labels={merchantLabels}
            renderers={merchantRenderers}
            filterConfig={merchantFilterConfig}
            sortableKeys={merchantSortableKeys}
            searchable
            searchPlaceholder="가맹점 이름 또는 코드를 검색하세요."
            rowKey={(row) => row.mchtCode}
            emptyMessage="조건에 맞는 가맹점이 없습니다."
            onRowClick={handleMerchantClick}
            selected={selectedMerchant}
          />
        )}

        {selectedMerchant ? (
          <MerchantDetailsModal
            merchant={selectedMerchant}
            details={merchantDetails}
            isLoading={isDetailLoading}
            isError={isDetailError}
            errorMessage={(detailError as Error | undefined)?.message}
            onRetry={() => refetchDetails()}
            onClose={closeDetails}
          />
        ) : null}
      </div>
    </section>
  );
};

export default MerchantsPage;
