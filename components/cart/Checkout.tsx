import Forms from "@/components/checkout/Forms";
import ButtonCLose from "../checkout/ButtonCLose";

import type { Dispatch, SetStateAction } from "react";

type Props = {
  setShow: Dispatch<SetStateAction<boolean>>;
};
export default function CheckoutPage({setShow}:Props) {
  return (
    <main className="min-w-lvw h-screen section-spac flex items-center justify-center fixed top-[8vh] left-1/2 -translate-x-1/2 bg-gray-500/90 z-[100]">
      <div className="w-[70%] z-[100] absolute scale-90">
        <div className="grid items-start gap-7 bg-white border border-zinc-900 rounded-4xl p-3 lg:grid-cols-[1fr]">
          <Forms />
        </div>
        <ButtonCLose setShow={setShow} />
      </div>
    </main>
  );
}
