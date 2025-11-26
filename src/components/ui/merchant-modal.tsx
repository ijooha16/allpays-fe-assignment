import {
  formatMerchantDetailValue,
  humanizeDetailKey,
  MerchantDetailsRecord,
} from "@/src/lib/utils/merchants";
import { MerchantType } from "@/src/types/data.type";

const MerchantDetailsModal = ({
  merchant,
  details,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onClose,
}: MerchantDetailsModalProps) => {
  const detailEntries = details ? Object.entries(details) : [];

  return (
    <div
      className="flex justify-center px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl rounded-br-2xl rounded-tr-2xl -translate-x-8 bg-neutral-100 p-6 pl-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-400">
              {merchant.mchtCode}
            </p>
            <h2 className="text-xl font-semibold text-neutral-900">
              {merchant.mchtName}
            </h2>
          </div>
        </div>

        <div className="mt-4 min-h-[180px]">
          {isLoading ? (
            <div className="rounded-xl border border-dashed border-neutral-200 px-4 py-10 text-center text-sm text-neutral-500">
              상세 정보를 불러오는 중입니다...
            </div>
          ) : isError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-700">
              상세 정보를 불러오지 못했습니다.{" "}
              <span className="block text-xs text-red-500">
                {errorMessage ?? "잠시 후 다시 시도해주세요."}
              </span>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={onRetry}
                  className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
                >
                  다시 시도
                </button>
              </div>
            </div>
          ) : detailEntries.length ? (
            <dl className="mt-4 divide-y divide-neutral-100 rounded-xl border border-neutral-100 bg-white">
              {detailEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="grid grid-cols-[140px_1fr] items-start gap-4 px-4 py-3 first:rounded-t-xl last:rounded-b-xl"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {humanizeDetailKey(key)}
                  </dt>
                  <dd className="text-sm text-neutral-800">
                    {formatMerchantDetailValue(value)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="rounded-xl border border-dashed border-neutral-200 px-4 py-10 text-center text-sm text-neutral-500">
              표시할 상세 정보가 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MerchantDetailsModal;

type MerchantDetailsModalProps = {
  merchant: MerchantType;
  details: MerchantDetailsRecord | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  onClose: () => void;
};
