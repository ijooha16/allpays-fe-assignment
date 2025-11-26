"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

import ListFilterControl from "../../components/layout/list-option";
import ListSortControl from "../../components/layout/list-sort-control";
import {
  compareByType,
  formatCellValue,
  toReadableLabel,
} from "../../lib/utils/list";
import type {
  ListProps,
  SortState,
  UnknownRecord,
} from "../../types/list.type";

const List = <T extends UnknownRecord>({
  data,
  labels,
  renderers,
  filterConfig,
  sortableKeys,
  searchable = false,
  searchPlaceholder = "검색어를 입력하세요.",
  rowKey,
  emptyMessage = "표시할 데이터가 없습니다.",
  onRowClick,
  selected,
}: ListProps<T>) => {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [openFilterKey, setOpenFilterKey] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [sortConfig, setSortConfig] = useState<SortState>(null);
  const filterContainersRef = useRef<Record<string, HTMLDivElement | null>>({});

  const columnKeys = useMemo(() => {
    const keySet = new Set<string>();

    data.forEach((row) => {
      Object.keys(row ?? {}).forEach((key) => keySet.add(key));
    });

    if (keySet.size > 0) {
      return Array.from(keySet);
    }

    if (labels) {
      const labelKeys = Object.keys(labels as Record<string, string>);
      if (labelKeys.length > 0) return labelKeys;
    }

    if (filterConfig) {
      const filterKeys = Object.keys(filterConfig as Record<string, unknown>);
      if (filterKeys.length > 0) return filterKeys;
    }

    return [];
  }, [data, labels, filterConfig]);

  const sortableKeySet = useMemo(() => {
    const keys =
      sortableKeys && sortableKeys.length
        ? sortableKeys.map((key) => String(key))
        : columnKeys;
    return new Set(keys);
  }, [sortableKeys, columnKeys]);

  const filterableKeys = useMemo(() => {
    if (!filterConfig) return new Set<string>();
    return new Set(Object.keys(filterConfig as Record<string, unknown>));
  }, [filterConfig]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  const toggleSort = (key: string) => {
    if (!sortableKeySet.has(key)) return;

    setSortConfig((prev) => {
      if (!prev || prev.key !== key) {
        return { key, direction: "asc" };
      }

      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }

      return null;
    });
  };

  const handleRowKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    row: T
  ) => {
    if (!onRowClick) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onRowClick(row);
    }
  };

  const columnOptions = useMemo(() => {
    const options: Record<string, string[]> = {};

    columnKeys.forEach((key) => {
      if (!filterableKeys.has(key)) return;

      const enumOptions =
        filterConfig?.[key as keyof T & string]?.map((option) =>
          String(option)
        ) ?? [];

      if (enumOptions.length > 0) {
        options[key] = enumOptions;
        return;
      }

      const uniqueValues = new Set<string>();
      data.forEach((row) => {
        const value = row[key as keyof T];
        uniqueValues.add(formatCellValue(value));
      });

      options[key] = Array.from(uniqueValues);
    });

    return options;
  }, [columnKeys, data, filterableKeys, filterConfig]);

  const filteredData = useMemo(() => {
    let result = data;

    const activeFilterKeys = Object.keys(filters);
    if (activeFilterKeys.length) {
      result = result.filter((row) =>
        activeFilterKeys.every((key) => {
          const value = row[key as keyof T];
          return formatCellValue(value) === filters[key];
        })
      );
    }

    if (searchable) {
      const keyword = searchValue.trim().toLowerCase();
      if (keyword) {
        result = result.filter((row) =>
          columnKeys.some((key) => {
            const cellValue = formatCellValue(
              row[key as keyof T]
            ).toLowerCase();
            return cellValue.includes(keyword);
          })
        );
      }
    }

    return result;
  }, [columnKeys, data, filters, searchValue, searchable]);

  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;

    const { key, direction } = sortConfig;
    const sorted = [...filteredData];

    sorted.sort((rowA, rowB) => {
      const valueA = rowA[key as keyof T];
      const valueB = rowB[key as keyof T];
      const comparison = compareByType(valueA, valueB);
      return direction === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [filteredData, sortConfig]);

  const handleFilterChange = (key: string, value: string | null) => {
    setFilters((prev) => {
      const next = { ...prev };
      if (!value) {
        delete next[key];
      } else {
        next[key] = value;
      }
      return next;
    });
    setOpenFilterKey(null);
  };

  useEffect(() => {
    if (!openFilterKey) return undefined;

    const handleClickOutside = (event: MouseEvent) => {
      const container = filterContainersRef.current[openFilterKey];
      if (container?.contains(event.target as Node)) {
        return;
      }
      setOpenFilterKey(null);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openFilterKey]);

  const getLabel = (key: string) => {
    if (labels && key in labels) {
      return labels[key as keyof T & string] as string;
    }
    return toReadableLabel(key);
  };

  const getRenderer = (key: string) => {
    if (renderers && key in renderers) {
      return renderers[key as keyof T & string];
    }
    return undefined;
  };

  return (
    <div className="z-50 relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      {searchable ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 px-4 py-3">
          <input
            type="search"
            value={searchValue}
            placeholder={searchPlaceholder}
            onChange={handleSearchChange}
            className="w-full flex-1 rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-700 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-200"
          />
          {searchValue ? (
            <button
              type="button"
              onClick={() => setSearchValue("")}
              className="rounded-md px-3 py-2 text-sm text-neutral-500 transition hover:bg-neutral-100"
            >
              검색 초기화
            </button>
          ) : null}
        </div>
      ) : null}
      <div className="overflow-x-auto  min-h-72">
        <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
          <thead className="bg-neutral-50 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            <tr>
              {columnKeys.map((key) => {
                const label = getLabel(key);
                const filterable = filterableKeys.has(key);
                const isSortable = sortableKeySet.has(key);
                const isOpen = openFilterKey === key;
                const hasFilter = Boolean(filters[key]);
                const currentSortDirection =
                  sortConfig?.key === key ? sortConfig.direction : null;
                const registerFilterContainer = (
                  node: HTMLDivElement | null
                ) => {
                  if (node) {
                    filterContainersRef.current[key] = node;
                  } else {
                    delete filterContainersRef.current[key];
                  }
                };

                return (
                  <th key={key} className="relative px-4 py-3">
                    <div className="flex items-center gap-2 text-neutral-600">
                      <ListSortControl
                        label={label}
                        isSortable={isSortable}
                        direction={currentSortDirection}
                        onToggle={() => toggleSort(key)}
                      />

                      {filterable ? (
                        <ListFilterControl
                          hasFilter={hasFilter}
                          activeLabel={filters[key]}
                          isOpen={isOpen}
                          options={columnOptions[key] ?? []}
                          onToggle={() =>
                            setOpenFilterKey((prev) =>
                              prev === key ? null : key
                            )
                          }
                          onReset={() => handleFilterChange(key, null)}
                          onSelect={(option) => handleFilterChange(key, option)}
                          registerContainer={registerFilterContainer}
                        />
                      ) : null}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100  text-sm text-neutral-800">
            {sortedData.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-32 text-center text-sm text-neutral-400"
                  colSpan={Math.max(columnKeys.length, 1)}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => {
                const uniqueKey = rowKey
                  ? rowKey(row, rowIndex)
                  : `row-${rowIndex}`;
                const isRowClickable = Boolean(onRowClick);
                const rowClassNames = [
                  `${
                    selected && row.mchtCode === selected.mchtCode
                      ? "bg-neutral-100"
                      : ""
                  } hover:bg-neutral-50`,
                  isRowClickable
                    ? "cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-neutral-300"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")
                  .trim();

                return (
                  <tr
                    key={uniqueKey}
                    className={rowClassNames}
                    onClick={
                      isRowClickable ? () => onRowClick?.(row) : undefined
                    }
                    onKeyDown={
                      isRowClickable
                        ? (event) => handleRowKeyDown(event, row)
                        : undefined
                    }
                    tabIndex={isRowClickable ? 0 : undefined}
                    role={isRowClickable ? "button" : undefined}
                  >
                    {columnKeys.map((key) => {
                      const renderer = getRenderer(key);
                      const value = row[key as keyof T];
                      const fallback = formatCellValue(value);
                      const content =
                        renderer?.(value, row) ??
                        (fallback === "" ? (
                          <span className="text-neutral-400">-</span>
                        ) : (
                          fallback
                        ));

                      return (
                        <td key={key} className="px-4 py-3 align-middle">
                          {content}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default List;
