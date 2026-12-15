"use client";

import { createContext, useContext, useState } from "react";

type ProductsContextType = {
  view: string;
  setView: React.Dispatch<React.SetStateAction<string>>;
};

const ProductsContext = createContext<ProductsContextType | null>(null);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState("grid");

  return (
    <ProductsContext.Provider value={{ view, setView }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProductsContext() {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("ProductsProvider is missing");
  }

  return context;
}
