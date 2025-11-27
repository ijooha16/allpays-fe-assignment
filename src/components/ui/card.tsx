import { CircleDollarSignIcon, Store } from "lucide-react";

type CardProps = {
  label: string;
  amount: string;
  differ?: number;
  countLabel?: string;
};

const Card = ({ label, amount, differ, countLabel }: CardProps) => {
  const renderDiffer = () => {
    if (differ === undefined) return null;
    const isPositive = differ >= 0;
    return (
      <p
        className={`font-semibold text-sm flex items-center ${
          isPositive ? "text-[#2caf51]" : "text-[#ec4646]"
        }`}
      >
        {isPositive ? "+" : ""}
        {differ}%<span className="text-xs">{isPositive ? " ▲" : " ▼"}</span>
      </p>
    );
  };

  return (
    <div className="bg-white rounded-2xl p-6 space-y-0.5">
      <div className="flex items-center justify-between gap-2 pb-6">
        <h2 className="text-sm font-semibold text-neutral-500">{label}</h2>
        {label.includes("매출") ? (
          <CircleDollarSignIcon color="gray" size={20} />
        ) : (
          <Store color="gray" size={20} />
        )}
      </div>
      <div className="flex items-baseline gap-2">
        <p className="text-2xl font-bold text-neutral-900">{amount}</p>
        {renderDiffer()}
      </div>
      {countLabel ? (
        <p className="text-sm text-neutral-500">{countLabel}</p>
      ) : null}
    </div>
  );
};

export default Card;
