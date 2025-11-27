"use client";

import { Stars } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navigator = () => {
  const path = usePathname();
  const items = [
    { href: "/", label: "대시보드" },
    { href: "/payments", label: "거래 내역" },
    { href: "/merchants", label: "가맹점" },
  ];

  return (
    <div className="sticky md:gap-0 gap-14 flex pl-4 md:flex-col w-62 flex-nowrap min-w-42 bg-white rounded-2xl h-[calc(100vh-80px)]">
      <div className="font-bold text-2xl px-2 py-8 text-[#4a8c68]">
        <div className="flex gap-2 items-center">
          <Stars />
          Logo
        </div>
      </div>
      <div className="flex flex-col w-full">
        {items.map((item) => (
          <LinkItem key={item.href} {...item} isActive={path === item.href} />
        ))}
      </div>
    </div>
  );
};

export default Navigator;

type LinkItemProps = {
  href: string;
  label: string;
  isActive: boolean;
};

const LinkItem = ({ href, label, isActive }: LinkItemProps) => {
  return (
    <Link
      href={href}
      className={`${
        isActive ? "text-black bg-[#f7f7f7]" : "text-neutral-400"
      } font-semibold text-md py-3.5 px-6 hover:bg-gray-50 rounded-tl-full rounded-bl-full`}
    >
      {label}
    </Link>
  );
};
