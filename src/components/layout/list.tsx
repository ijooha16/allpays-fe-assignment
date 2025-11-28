"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

import ListContent from "@/src/components/layout/list-content";
import ListToolbar from "@/src/components/layout/list-toolbar";
import {
  compareByType,
  formatCellValue,
  toReadableLabel,
} from "@/src/lib/utils/list";
import type {
  ListProps,
  SortState,
  UnknownRecord,
} from "@/src/types/list.type";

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

  const hasActiveFilters = Object.keys(filters).length > 0;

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

  const clearFilters = () => {
    setFilters({});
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

  return (
    <div className="z-50 relative">
      <ListToolbar
        searchable={searchable}
        searchValue={searchValue}
        searchPlaceholder={searchPlaceholder}
        onChange={handleSearchChange}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />
      <div className="mt-3 z-50 relative overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <ListContent
          columnKeys={columnKeys}
          columnOptions={columnOptions}
          filters={filters}
          sortableKeySet={sortableKeySet}
          sortConfig={sortConfig}
          openFilterKey={openFilterKey}
          data={sortedData}
          renderers={renderers}
          rowKey={rowKey}
          emptyMessage={emptyMessage}
          filterableKeys={filterableKeys}
          getLabel={getLabel}
          onToggleSort={toggleSort}
          onFilterChange={handleFilterChange}
          onToggleFilter={(key) =>
            setOpenFilterKey((prev) => (prev === key ? null : key))
          }
          registerFilterContainer={(key, node) => {
            if (node) {
              filterContainersRef.current[key] = node;
            } else {
              delete filterContainersRef.current[key];
            }
          }}
          onRowClick={onRowClick}
          onRowKeyDown={handleRowKeyDown}
          selected={selected}
        />
      </div>
    </div>
  );
};

export default List;
