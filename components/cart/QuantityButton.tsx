
"use client";

import {
  decreaseCartAction,
  increaseCartAction,
} from "@/actions/cartActions";
import { Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  quantity: number;
  data: string;
};

const QuantityButton = ({ quantity, data: dataID }: Props) => {
  const router = useRouter();

  const handleIncrease = async () => {
    await increaseCartAction(dataID);
    router.refresh();
  };

  const handleDecrease = async () => {
    if (quantity > 1) {
      await decreaseCartAction(dataID);
      router.refresh();
    }
  };

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 rounded-lg border border-(--color-beige) px-2 py-1.5">
        <button
          onClick={handleIncrease}
          aria-label="افزایش تعداد"
          className="text-(--color-forest)"
        >
          <Plus size={16} />
        </button>

        <span className="min-w-5 text-center text-sm font-bold text-(--color-forest)">
          {quantity}
        </span>

        <button
          disabled={quantity <= 1}
          onClick={handleDecrease}
          aria-label="کاهش تعداد"
          className="text-(--color-forest) disabled:opacity-40"
        >
          <Minus size={16} />
        </button>
      </div>
    </div>
  );
};

export default QuantityButton;
