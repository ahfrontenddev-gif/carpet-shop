import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

const Nopr = () => {
  return (
    <div className="rounded-3xl bg-(--color-warm-white) px-6 py-20 text-center shadow-sm">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-(--color-cream)">
        <ShoppingBag size={34} className="text-(--color-forest)" />
      </div>

      <h2 className="text-xl font-bold text-(--color-forest)">
        سبد خرید شما خالی است
      </h2>

      <p className="mt-3 text-sm text-(--color-brown)">
        هنوز محصولی به سبد خرید اضافه نکرده‌اید.
      </p>

      <Link
        href="/products"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-(--color-forest) px-7 py-3 text-sm font-semibold text-white transition hover:bg-(--color-brown)"
      >
        مشاهده محصولات
        <ArrowLeft size={17} />
      </Link>
    </div>
  );
};

export default Nopr;
