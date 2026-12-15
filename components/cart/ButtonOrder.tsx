"use client";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import CheckoutPage from "./Checkout";

const ButtonOrder = ({ user }) => {
  const [show, setShow] = useState(false);

  const onCLick = () => {
    setShow(true);
  };

  return (
    <>
      <button
        onClick={onCLick}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-(--color-forest) py-4 text-sm font-bold !text-white transition hover:bg-(--color-brown)"
      >
        ادامه و ثبت سفارش
        <ArrowLeft size={18} />
      </button>
      {show && <CheckoutPage setShow={setShow} />}
    </>
  );
};

export default ButtonOrder;
