"use client"

import { useProductsContext } from "@/context/ProductsContext";
import { Grid2X2, List } from "lucide-react";

const Grid = () => {
      const { view, setView } = useProductsContext();
    
  return (
    <>
      <button
        onClick={() => setView("grid")}
        aria-label="نمایش شبکه‌ای"
        className={`hidden rounded-xl p-3 transition md:block ${
          view === "grid"
            ? "bg-(--color-forest) text-white"
            : "border border-stone-300 bg-white text-stone-600 hover:border-(--color-forest)"
        }`}
      >
        <Grid2X2 size={18} />
      </button>
      <button
        onClick={() => setView("list")}
        aria-label="نمایش لیستی"
        className={`hidden rounded-xl p-3 transition md:block ${
          view === "list"
            ? "bg-(--color-forest) text-white"
            : "border border-stone-300 bg-white text-stone-600 hover:border-(--color-forest)"
        }`}
      >
        <List size={18} />
      </button>
    </>
  );
};

export default Grid;
