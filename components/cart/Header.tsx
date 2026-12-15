import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const Header = () => {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-3 text-sm font-medium text-(--color-gold)">
          فروشگاه قالی‌خانه
        </p>
        <h1 className="text-3xl font-bold text-(--color-forest) sm:text-4xl">
          سبد خرید
        </h1>
        <p className="mt-3 text-sm text-(--color-brown)">
          محصولات انتخاب‌شده خود را بررسی کنید.
        </p>
      </div>

      <Link
        href="/products"
        className="flex w-fit items-center gap-2 text-sm font-semibold text-(--color-forest) transition hover:text-(--color-gold)"
      >
        ادامه خرید
        <ArrowLeft size={18} />
      </Link>
    </div>
  );
};

export default Header;
