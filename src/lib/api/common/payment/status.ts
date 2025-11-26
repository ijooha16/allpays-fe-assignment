export const getCommonPaymentStatus = async () => {
  const res = await fetch("/api/common/payment/status", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch payment statuses";
    throw new Error(message);
  }

  return data;
};
