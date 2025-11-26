export const getHealth = async () => {
  const res = await fetch("/api/health", { cache: "no-store" });
  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data?.message ?? "Failed to fetch health status";
    throw new Error(message);
  }

  return data;
};
