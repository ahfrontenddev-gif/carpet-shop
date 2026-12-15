import type { Models } from "node-appwrite";

export interface Product extends Models.Row {
  name: string;
  slug: string;
  price: number;
  img: string;
  category: string;
  description: string;
  stock: number;
  size: string;
  color: string;
  images: string[];
  discount: number;
  salesCount: number;
}