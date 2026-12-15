import Link from "next/link";
import { Filter } from "lucide-react";
import Image from "next/image";
import User from "./User";
import CartShop from "./CartShop";
import { getCartCountAction } from "@/actions/cartActions";

const links = [
  { label: "خانه", href: "/" },
  { label: "فروشگاه", href: "/products" },
  { label: "درباره ما", href: "/about" },
  { label: "ارتباط ما", href: "/concat" },
];

export default async function Header() {
  const count = await getCartCountAction()
  return (
    <header className="sticky top-0 z-50 border-b border-black/30 bg-[#fffdf8]/95 backdrop-blur">
      <div className="container flex  items-center justify-between gap-6">
        <Link
          href="/"
          className="text-2xl font-black text-[var(--color-forest)]"
        >
          <Image
            src="/images/logo/logo.png"
            alt="logo"
            width={150}
            height={80}
          />
        </Link>
        <nav className="hidden items-center gap-7 text-2xs text-stone-700 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[var(--color-gold)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-[var(--color-forest)]">
          <Link href="/products" aria-label="جستجو">
            <Filter size={20} />
          </Link>
          <User />
          <CartShop count={count}/>
        </div>
      </div>
    </header>
  );
}
