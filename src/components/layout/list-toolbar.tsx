import { Search } from "lucide-react";
import type { ChangeEvent } from "react";

type ListToolbarProps = {
  searchable: boolean;
  searchValue: string;
  searchPlaceholder: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

const ListToolbar = ({
  searchable,
  searchValue,
  searchPlaceholder,
  onChange,
}: ListToolbarProps) => {
  if (!searchable) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 border border-neutral-200 px-3  rounded-lg bg-white">
      <Search color="gray" size={20} />
      <input
        type="search"
        value={searchValue}
        placeholder={searchPlaceholder}
        onChange={onChange}
        className="w-full flex-1 py-2 text-sm text-neutral-700 focus:outline-none"
      />
    </div>
  );
};

export default ListToolbar;
