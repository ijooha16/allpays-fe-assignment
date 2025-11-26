export const getMerchantsList = async () => {
  const res = await fetch("/api/merchants/list", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch merchants list";
    throw new Error(message);
  }

  return data;
};
