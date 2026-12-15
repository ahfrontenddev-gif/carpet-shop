import { getImageUrl } from "@/services/storageService";
import { ShieldCheck, Trash2 } from "lucide-react";
import Image from "next/image";
import QuantityButton from "./QuantityButton";
import DeleteItem from "./DeleteItem";

import type { Cart } from "@/types/cart";
import type { Product } from "@/types/product";

type Props = {
  data: Cart[];
  products: Product[];
};

async function CartItems({ data, products }: Props) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl bg-(--color-warm-white) px-6 py-4">
        <h2 className="font-bold text-(--color-forest)">محصولات سبد خرید</h2>
        <span className="text-sm text-(--color-brown)">
          {products.length.toLocaleString("fa-IR")}
          محصول
        </span>
      </div>

      {products.map((item, index) => {
        return (
          <article
            key={item.$id}
            className="grid grid-cols-[100px_1fr] gap-4 rounded-2xl bg-white p-4 sm:grid-cols-[130px_1fr]"
          >
            <div className="relative h-32 overflow-hidden rounded-xl bg-(--color-cream)">
              <Image
                src={getImageUrl(item.img)}
                alt={item.name}
                fill
                sizes="130px"
                className="object-cover"
              />
            </div>

            <div className="flex min-w-0 flex-col justify-between py-1">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-(--color-forest)">
                      {item.name}
                    </h3>
                  </div>

                  <DeleteItem data={data[0].$id}/>
                </div>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-(--color-brown)">
                  <span>ابعاد: {item.size}</span>
                  <span className="flex items-center gap-1">
                    رنگ:{" "}
                    {item.color
                      .split(" ")
                      .slice(0, 1)
                      .map((color, index) => (
                        <button
                          key={color}
                          aria-label={`انتخاب رنگ ${index + 1}`}
                          className="size-5 rounded-full border-2 
                            border-white"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                  </span>
                </div>
              </div>

              <QuantityButton
                quantity={data[index].quantity}
                data={data[0].$id}
              />
            </div>
          </article>
        );
      })}

      <div className="flex items-center gap-3 rounded-2xl bg-(--color-warm-white) p-5 text-sm text-(--color-brown)">
        <ShieldCheck size={22} className="shrink-0 text-(--color-gold)" />
        خرید شما با ضمانت اصالت و کیفیت محصولات انجام می‌شود.
      </div>
    </section>
  );
}

export default CartItems;
