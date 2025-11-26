import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";

import type { SortDirection } from "../../types/list.type";

type ListSortControlProps = {
  label: string;
  isSortable: boolean;
  direction: SortDirection | null;
  onToggle: () => void;
};

const ListSortControl = ({
  label,
  isSortable,
  direction,
  onToggle,
}: ListSortControlProps) => {
  if (!isSortable) {
    return <span className="font-medium text-neutral-600">{label}</span>;
  }

  const renderIcon = () => {
    if (direction === "asc") {
      return <ChevronUp size={16} color="blue" />;
    }

    if (direction === "desc") {
      return <ChevronDown size={16} color="red" />;
    }

    return <ChevronsUpDown size={16} />;
  };

  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex items-center gap-1 font-medium text-neutral-700 transition hover:text-neutral-900"
    >
      <span>{label}</span>
      <span className="text-[10px] text-neutral-400">{renderIcon()}</span>
    </button>
  );
};

export default ListSortControl;
