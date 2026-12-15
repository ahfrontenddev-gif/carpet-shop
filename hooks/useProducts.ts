// "use client";

// import { GET } from "@/app/api/products/route";
// import { useQuery } from "@tanstack/react-query";

// export function useProducts() {
//   return useQuery({
//     queryKey: ["products"],
//     queryFn: GET,

//     staleTime: 60 * 1000,

//     gcTime: 5 * 60 * 1000,

//     retry: 1,

//     refetchOnWindowFocus: false,
//   });
// }
"use client";

import { useQuery } from "@tanstack/react-query";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],

    queryFn: async () => {
      const response = await fetch("/api/products");

      if (!response.ok) {
        throw new Error("دریافت محصولات ناموفق بود.");
      }

      return response.json();
    },

    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}