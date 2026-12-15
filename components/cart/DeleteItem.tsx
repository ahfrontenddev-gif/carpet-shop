"use client";

import { removeCartAction } from "@/actions/cartActions";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  data: string;
};

const DeleteItem = ({ data: cartId }: Props) => {
  const router = useRouter();

  const handleRemove = async () => {
    await removeCartAction(cartId);
    router.refresh();
  };

  return (
    <button
      onClick={handleRemove}
      aria-label="حذف محصول"
      className="rounded-lg p-2 text-(--color-brown) transition hover:bg-red-50 hover:text-red-600"
    >
      <Trash2 size={18} />
    </button>
  );
};

export default DeleteItem;