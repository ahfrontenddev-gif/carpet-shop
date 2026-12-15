"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { addProductAction } from "@/actions/cartActions";

export default function AddToCart({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddToCart = async () => {
    try {
      setLoading(true);

      await addProductAction(productId);

      toast.success("محصول به سبد خرید اضافه شد");

      router.refresh();
    } catch (error) {
      console.error("Add to Cart Error:", error);
      toast.error("افزودن محصول ناموفق بود");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={loading}
      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-(--color-forest) px-3 py-3 text-xs text-white transition hover:bg-(--color-brown) disabled:opacity-50"
    >
      <ShoppingCart size={16} />
      {loading ? "در حال افزودن..." : "افزودن به سبد خرید"}
    </button>
  );
}