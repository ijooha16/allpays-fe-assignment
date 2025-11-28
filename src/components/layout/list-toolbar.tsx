import { Search } from "lucide-react";
import type { ChangeEvent } from "react";

type ListToolbarProps = {
  searchable: boolean;
  searchValue: string;
  searchPlaceholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
};

const ListToolbar = ({
  searchable,
  searchValue,
  searchPlaceholder,
  onChange,
  hasActiveFilters,
  onClearFilters,
}: ListToolbarProps) => {
  if (!searchable) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2">
      <div className="flex flex-1 items-center gap-2">
        <Search color="gray" size={18} />
        <input
          type="search"
          value={searchValue}
          placeholder={searchPlaceholder}
          onChange={onChange}
          className="w-full flex-1 border-none bg-transparent py-1 text-sm text-neutral-700 focus:outline-none"
        />
      </div>
      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onClearFilters}
          className="rounded-md border border-neutral-200 px-2 py-1 text-xs text-neutral-500 transition hover:bg-neutral-100"
        >
          필터 초기화
        </button>
      ) : null}
    </div>
  );
};

export default ListToolbar;
