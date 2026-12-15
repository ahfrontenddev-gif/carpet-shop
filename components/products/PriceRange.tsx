"use client";

import { useState } from "react";

const PriceRange = () => {
  const [range, setRange] = useState(0);
  return (
    <div className="border-b border-stone-100 py-5">
      <h4 className="mb-4 font-bold">محدوده قیمت</h4>
      <input
        type="range"
        min="0"
        max="2000000000"
        name="price"
        step="5000000"
        value={range}
        onChange={(e) => setRange(Number(e.target.value))}
        className="w-full accent-[var(--color-forest)]"
      />
      <div className="mt-3 flex justify-between text-xs text-stone-500">
        <span>۰ تومان</span>
        <span>{range}تومان</span>

        <span>۲۰ میلیون</span>
      </div>
    </div>
  );
};

export default PriceRange;
