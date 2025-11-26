export const getCommonPaymentType = async () => {
  const res = await fetch("/api/common/payment/type", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch payment types";
    throw new Error(message);
  }

  return data;
};
