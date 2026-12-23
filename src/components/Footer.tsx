import Link from "next/link";
import Image from "next/image";
import AboutUs from "./landing/AboutUs";

const groups = [
  [["Products","/menu"],["Cart","/carts"],["FAQs","/#faq"],["Photo credits","/catalog/credits.txt"]],
  [["My account","/account"],["Track orders","/account/orders"],["Loyalty","/account/loyalty"]],
  [["Our chefs","/chefs"],["Reserve a table","/reservation"],["My reservations","/my-reservations"]],
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 px-5 py-14 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-5">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <Image src="/logo.svg" width={36} height={36} alt="" />DairyConnect
          </Link>
          <p className="mt-4 text-sm text-blue-100">Fresh Dairy, Delivered to Your Doorstep.</p>
        </div>
        {groups.map((links,i) => (
          <div key={links[0][0]} className="flex flex-col items-start gap-4 text-sm text-blue-50 [&_a:hover]:underline">
            {links.map(([label,url]) => <Link key={url} href={url}>{label}</Link>)}
            {i === 2 && <AboutUs />}
          </div>
        ))}
      </div>
    </footer>
  );
}
