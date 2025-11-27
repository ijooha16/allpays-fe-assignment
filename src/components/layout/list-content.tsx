import ListFilterControl from "@/src/components/layout/list-option";
import ListSortControl from "@/src/components/layout/list-sort-control";
import { formatCellValue } from "@/src/lib/utils/list";
import type { UnknownRecord } from "@/src/types/list.type";

type ListContentProps<T extends UnknownRecord> = {
  columnKeys: string[];
  columnOptions: Record<string, string[]>;
  filterableKeys: Set<string>;
  filters: Record<string, string>;
  sortableKeySet: Set<string>;
  sortConfig: { key: string; direction: "asc" | "desc" } | null;
  openFilterKey: string | null;
  selected?: T | null;
  rowKey?: (row: T, index: number) => string;
  emptyMessage: string;
  data: T[];
  renderers?: Partial<
    Record<keyof T & string, (value: T[keyof T], row: T) => React.ReactNode>
  >;
  getLabel: (key: string) => string;
  onToggleSort: (key: string) => void;
  onFilterChange: (key: string, value: string | null) => void;
  onToggleFilter: (key: string) => void;
  registerFilterContainer: (key: string, node: HTMLDivElement | null) => void;
  onRowClick?: (row: T) => void;
  onRowKeyDown: (
    event: React.KeyboardEvent<HTMLTableRowElement>,
    row: T
  ) => void;
};

const ListContent = <T extends UnknownRecord>({
  columnKeys,
  columnOptions,
  filters,
  sortableKeySet,
  sortConfig,
  openFilterKey,
  data,
  renderers,
  rowKey,
  emptyMessage,
  filterableKeys,
  onToggleSort,
  onFilterChange,
  onToggleFilter,
  registerFilterContainer,
  onRowClick,
  onRowKeyDown,
  selected,
  getLabel,
}: ListContentProps<T>) => {
  const getRenderer = (key: string) => {
    if (renderers && key in renderers) {
      return renderers[key as keyof T & string];
    }
    return undefined;
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-h-72 max-h-[calc(100vh-234px)] overflow-y-auto">
        <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
          <thead className="sticky top-0 z-10 bg-neutral-50 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            <tr>
              {columnKeys.map((key) => {
                const label = getLabel(key);
                const filterable = filterableKeys.has(key);
                const isSortable = sortableKeySet.has(key);
                const isOpen = openFilterKey === key;
                const hasFilter = Boolean(filters[key]);
                const currentSortDirection =
                  sortConfig?.key === key ? sortConfig.direction : null;

                return (
                  <th key={key} className="relative px-4 py-3">
                    <div className="flex items-center gap-2 text-neutral-600">
                      <ListSortControl
                        label={label}
                        isSortable={isSortable}
                        direction={currentSortDirection}
                        onToggle={() => onToggleSort(key)}
                      />

                      {filterable ? (
                        <ListFilterControl
                          hasFilter={hasFilter}
                          activeLabel={filters[key]}
                          isOpen={isOpen}
                          options={columnOptions[key] ?? []}
                          onToggle={() => onToggleFilter(key)}
                          onReset={() => onFilterChange(key, null)}
                          onSelect={(option) => onFilterChange(key, option)}
                          registerContainer={(node) =>
                            registerFilterContainer(key, node)
                          }
                        />
                      ) : null}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-sm text-neutral-800">
            {data.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-32 text-center text-sm text-neutral-400"
                  colSpan={Math.max(columnKeys.length, 1)}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => {
                const uniqueKey = rowKey
                  ? rowKey(row, rowIndex)
                  : `row-${rowIndex}`;
                const isRowClickable = Boolean(onRowClick);
                const rowClassNames = [
                  selected === row ? "bg-neutral-100" : "",
                  "hover:bg-neutral-50",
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
                        ? (event) => onRowKeyDown(event, row)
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

export default ListContent;
