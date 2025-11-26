import { formatCellValue, toReadableLabel } from "../../lib/utils/list";
import type { MerchantType } from "../../types/data.type";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const normalizeMerchantsResponse = (raw: unknown): MerchantType[] => {
  if (Array.isArray(raw)) {
    return raw as MerchantType[];
  }

  if (isRecord(raw) && Array.isArray(raw.data)) {
    return raw.data as MerchantType[];
  }

  return [];
};

export type MerchantDetailsRecord = Record<string, unknown>;

export const normalizeMerchantDetailsResponse = (
  raw: unknown
): MerchantDetailsRecord | null => {
  if (!raw) return null;

  if (isRecord(raw) && isRecord(raw.data)) {
    return raw.data as MerchantDetailsRecord;
  }

  if (isRecord(raw)) {
    return raw as MerchantDetailsRecord;
  }

  return null;
};

export const formatMerchantDetailValue = (value: unknown) => {
  if (Array.isArray(value)) {
    if (value.length === 0) return "-";
    return value
      .map((item) => formatCellValue(item) || "-")
      .join(", ");
  }

  return formatCellValue(value) || "-";
};

export const humanizeDetailKey = (key: string) => toReadableLabel(key);
