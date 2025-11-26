export const getPaymentsList = async () => {
  const res = await fetch("/api/payments/list", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch payments list";
    throw new Error(message);
  }

  return data;
};
