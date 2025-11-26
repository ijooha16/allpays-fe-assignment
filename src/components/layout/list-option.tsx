import { useCallback } from "react";
import { SlidersIcon } from "lucide-react";

type ListFilterControlProps = {
  hasFilter: boolean;
  activeLabel?: string;
  isOpen: boolean;
  options: string[];
  onToggle: () => void;
  onReset: () => void;
  onSelect: (value: string) => void;
  registerContainer: (node: HTMLDivElement | null) => void;
};

const ListFilterControl = ({
  hasFilter,
  activeLabel,
  isOpen,
  options,
  onToggle,
  onReset,
  onSelect,
  registerContainer,
}: ListFilterControlProps) => {
  const handleRef = useCallback(
    (node: HTMLDivElement | null) => {
      registerContainer(node);
    },
    [registerContainer]
  );

  return (
    <div className="relative" ref={handleRef}>
      <button
        type="button"
        onClick={onToggle}
        className="text-[10px] text-neutral-400 flex items-center transition hover:text-neutral-700"
      >
        {hasFilter ? (
          <div className="font-semibold text-neutral-400 hover:text-neutral-700">
            {activeLabel ?? ""}
          </div>
        ) : (
          <SlidersIcon size={16} />
        )}
      </button>

      {isOpen ? (
        <div className="absolute right-0 top-5 z-10 mt-2 w-48 rounded-lg border border-neutral-200 bg-white p-3 text-xs shadow-lg">
          <button
            type="button"
            className="mb-1 w-full rounded-md px-2 py-2 text-left text-neutral-600 hover:bg-neutral-100"
            onClick={onReset}
          >
            전체 보기
          </button>
          <div className="max-h-48 overflow-auto rounded-md">
            {options.length ? (
              options.map((option, index) => (
                <button
                  key={`${option}-${index}`}
                  type="button"
                  className="block w-full px-2 py-2 text-left text-neutral-700 hover:bg-neutral-100"
                  onClick={() => onSelect(option)}
                >
                  {option || "값 없음"}
                </button>
              ))
            ) : (
              <p className="px-2 py-3 text-center text-[11px] text-neutral-400">
                선택할 값이 없습니다.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ListFilterControl;
