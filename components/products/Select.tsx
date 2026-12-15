"use client"

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";


const options = [
  { label: "پرفروش‌ترین", value: "bestselling" },
  { label: "جدیدترین", value: "newest" },
  { label: "ارزان‌ترین", value: "cheapest" },
  { label: "گران‌ترین", value: "expensive" },
  { label: "محبوب‌ترین", value: "popular" },
];

const Select = () => {
  const [selected, setSelected] = useState(options[0]);
  const [open, setOpen] = useState(false);

  const changeSort = (option: (typeof options)[number]) => {
    setSelected(option);
    setOpen(false);
  };
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex min-w-40 items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 transition hover:border-(--color-gold)"
        >
          {selected.label}
          <ChevronDown
            size={16}
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />

            <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-stone-200 bg-white p-1.5 shadow-lg">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => changeSort(option)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${
                    selected.value === option.value
                      ? "bg-(--color-cream) font-semibold text-(--color-forest)"
                      : "text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  {option.label}
                  {selected.value === option.value && <Check size={15} />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Select;
