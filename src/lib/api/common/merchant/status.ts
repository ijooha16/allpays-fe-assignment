export const getCommonMerchantStatus = async () => {
  const res = await fetch("/api/common/merchant/status", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch merchant statuses";
    throw new Error(message);
  }

  return data;
};
