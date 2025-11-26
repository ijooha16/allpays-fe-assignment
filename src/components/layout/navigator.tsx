import Link from "next/link";

const Navigator = () => {
  return (
    <div className="md:gap-0 gap-14 flex md:flex-col w-44">
      <LinkItem href="/" label="대시보드" />
      <LinkItem href="/payments" label="거래 내역" />
      <LinkItem href="/merchants" label="가맹점" />
    </div>
  );
};

export default Navigator;

const LinkItem = ({ href, label }: { href: string; label: string }) => {
  return (
    <Link href={href} className="block py-4 px-8 hover:bg-gray-50">
      {label}
    </Link>
  );
};
