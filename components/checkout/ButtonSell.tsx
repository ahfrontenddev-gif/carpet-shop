"use client";

import { ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ButtonSell = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleOrder = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/cart/clear", {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("خطا در خالی کردن سبد خرید");
      }

      toast.success("سبد خرید خالی شد");

      router.push("/products");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("عملیات ناموفق بود");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleOrder}
      disabled={loading}
      className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-forest)] py-2 font-bold text-white transition hover:opacity-90 disabled:opacity-50"
    >
      {loading ? "در حال پردازش..." : "ثبت سفارش"}
      <ChevronLeft size={18} />
    </button>
  );
};

export default ButtonSell;