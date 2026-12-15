import { Truck } from "lucide-react";
import ButtonOrder from "./ButtonOrder";

import type { Cart } from "@/types/cart";
import type { Product } from "@/types/product";

type Props = {
  data: Cart[];
  products: Product[];
  user:  string;
};

const OrderSummary = ({ data: carts, products, user }: Props) => {
  let total = 0;
  carts.forEach((item) => {
    const product = products.find((product) => product.$id === item.productId);

    if (product) {
      total += Number(product.price) * Number(item.quantity);
    }
  });
  
  return (
    <aside className="rounded-2xl bg-(--color-warm-white) p-6 shadow-sm lg:sticky lg:top-6">
      <h2 className="mb-6 text-lg font-bold text-(--color-forest)">
        خلاصه سفارش
      </h2>

      <div className="space-y-4 border-b border-(--color-beige) pb-5 text-sm">
        <div className="flex justify-between text-(--color-brown)">
          <span>
            قیمت محصولات
            {total}
          </span>
          <span>تومان</span>
        </div>

        <div className="flex justify-between text-(--color-brown)">
          <span>هزینه ارسال</span>
          <span className="font-semibold text-(--color-forest)">رایگان</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-(--color-beige) pt-5">
        <span className="font-bold text-(--color-forest)">
          مبلغ قابل پرداخت {total}
        </span>
        <span className="text-lg font-bold text-(--color-forest)">تومان</span>
      </div>

      <ButtonOrder user={user} />

      <div className="mt-5 flex items-center justify-center gap-2 font-bold text-xs text-(--color-brown)">
        <Truck size={16} />
        ارسال به سراسر کشور
      </div>
    </aside>
  );
};

export default OrderSummary;
