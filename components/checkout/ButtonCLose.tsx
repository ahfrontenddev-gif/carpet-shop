"use client";

import { X } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";

type Props = {
  setShow: Dispatch<SetStateAction<boolean>>;
};

const ButtonCLose = ({ setShow }: Props) => {
  return (
    <div className="bg-[var(--color-cream)] p-3 text-[var(--color-forest)] rounded-full border-2 absolute -top-3 -left-3 z-[200]">
      <X onClick={() => setShow(false)} />
    </div>
  );
};

export default ButtonCLose;
