import { ShoppingBag } from "lucide-react";
import Link from "next/link";

const CartShop = ({ count }: { count: number }) => {
  return (
    <span className="relative">
      <Link href="/cart" aria-label="سبد خرید">
        <ShoppingBag size={20} />
      </Link>

      {count > 0 && (
        <span className="absolute -top-1/2 -right-2 flex size-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
          {count}
        </span>
      )}
    </span>
  );
};

export default CartShop;