export const getMerchantDetails = async (mchtCode: string) => {
  if (!mchtCode) throw new Error("mchtCode is required");
  const res = await fetch(`/api/merchants/details/${encodeURIComponent(mchtCode)}`, { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch merchant details";
    throw new Error(message);
  }

  return data;
};
