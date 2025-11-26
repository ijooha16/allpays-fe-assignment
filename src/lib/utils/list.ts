const toNumericValue = (value: unknown): number | null => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const numeric = Number(trimmed);
    if (!Number.isNaN(numeric)) return numeric;
  }

  return null;
};

const toDateValue = (value: unknown): number | null => {
  if (value instanceof Date) return value.getTime();

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed || !/[-:/T]/.test(trimmed)) return null;
    const timestamp = Date.parse(trimmed);
    if (!Number.isNaN(timestamp)) return timestamp;
  }

  return null;
};

export const toReadableLabel = (key: string) => {
  if (!key) return "";
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .trim()
    .replace(/^./, (str) => str.toUpperCase());
};

export const formatCellValue = (value: unknown) => {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

export const compareByType = (a: unknown, b: unknown) => {
  const numA = toNumericValue(a);
  const numB = toNumericValue(b);

  if (numA !== null && numB !== null) {
    return numA - numB;
  }

  const dateA = toDateValue(a);
  const dateB = toDateValue(b);

  if (dateA !== null && dateB !== null) {
    return dateA - dateB;
  }

  const stringA = formatCellValue(a).toLowerCase();
  const stringB = formatCellValue(b).toLowerCase();

  return stringA.localeCompare(stringB, "ko", {
    numeric: true,
    sensitivity: "base",
  });
};
