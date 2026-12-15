"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { addProductAction } from "@/actions/cartActions";
import type { Product } from "@/types/product";

type Props = {
  data: Product;
};

const Client = ({ data }: Props) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const colors = data.color.split(" ");

  const handleAddToCart = async () => {
    try {
      setLoading(true);

      await addProductAction(data.$id);

      toast.success("محصول به سبد خرید اضافه شد");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("افزودن محصول ناموفق بود");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mt-6">
        <h3 className="mb-4 font-bold">انتخاب رنگ:</h3>

        <div className="flex gap-3">
          {colors.map((color, index) => (
            <button
              key={color}
              onClick={() => setSelectedColor(index)}
              aria-label={`انتخاب رنگ ${index + 1}`}
              className={`size-9 rounded-full border-2 ${
                selectedColor === index
                  ? "border-[var(--color-gold)] ring-2 ring-[var(--color-gold)]/30 scale-110"
                  : "border-white"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="mt-7 flex items-center gap-4">
        <span className="font-bold">تعداد:</span>

        <div className="flex items-center gap-5 rounded-full border border-stone-200 px-4 py-2">
          <button onClick={() => setQuantity((q) => q + 1)}>+</button>

          <span>{quantity.toLocaleString("fa-IR")}</span>

          <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
            -
          </button>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={loading}
          className="flex flex-1 items-center justify-center gap-3 rounded-full bg-[var(--color-forest)] py-4 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          <ShoppingCart size={20} />
          {loading ? "در حال افزودن..." : "افزودن به سبد خرید"}
        </button>
      </div>
    </>
  );
};

export default Client;
