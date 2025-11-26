import type { ReactNode } from "react";

export type UnknownRecord = Record<string, unknown>;

export type ColumnRenderer<T extends UnknownRecord> = (
  value: T[keyof T],
  row: T
) => ReactNode;

export type SortDirection = "asc" | "desc";

export type SortState = {
  key: string;
  direction: SortDirection;
} | null;

export type ListProps<T extends UnknownRecord> = {
  data: T[];
  labels?: Partial<Record<keyof T & string, string>>;
  renderers?: Partial<Record<keyof T & string, ColumnRenderer<T>>>;
  filterConfig?: Partial<Record<keyof T & string, readonly string[]>>;
  sortableKeys?: readonly (keyof T & string)[];
  searchable?: boolean;
  searchPlaceholder?: string;
  rowKey?: (row: T, index: number) => string;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  selected?: T | null;
};
