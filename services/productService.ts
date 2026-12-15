import "server-only";

import {
  tablesDB,
  DATABASE_ID,
  PRODUCTS_TABLE_ID,
} from "@/lib/appwrite";

import { Query } from "node-appwrite";
import { productSchema } from "@/schemas/productSchema";
import type { Product } from "@/types/product";

export type ProductFilters = {
  category?: string | string[];
  price?: string;
  color?: string | string[];
  size?: string | string[];
};

export async function getProducts(
  filters?: ProductFilters,
): Promise<Product[]> {
  try {
    const queries = [Query.orderDesc("$createdAt")];

    if (filters?.category) {
      const categories = Array.isArray(filters.category)
        ? filters.category
        : [filters.category];

      queries.push(Query.equal("category", categories));
    }

    if (filters?.color) {
      const colors = Array.isArray(filters.color)
        ? filters.color
        : [filters.color];

      queries.push(Query.equal("color", colors));
    }

    if (filters?.size) {
      const sizes = Array.isArray(filters.size)
        ? filters.size
        : [filters.size];

      queries.push(Query.equal("size", sizes));
    }

    if (filters?.price) {
      queries.push(
        Query.lessThanEqual("price", Number(filters.price)),
      );
    }

    const response = await tablesDB.listRows<Product>({
      databaseId: DATABASE_ID,
      tableId: PRODUCTS_TABLE_ID,
      queries,
    });

    const result = productSchema.array().safeParse(response.rows);

    if (!result.success) {
      console.error("Product Validation Error:", result.error);
      throw new Error("Invalid product data");
    }

    return result.data as Product[];
  } catch (error) {
    console.error("Get Products Error:", error);
    throw new Error("دریافت محصولات با خطا مواجه شد.");
  }
}

export async function getProduct(
  id: string,
): Promise<Product | null> {
  if (!id) return null;

  try {
    const data = await tablesDB.getRow<Product>({
      databaseId: DATABASE_ID,
      tableId: PRODUCTS_TABLE_ID,
      rowId: id,
    });

    const result = productSchema.safeParse(data);

    if (!result.success) {
      console.error("Product Validation Error:", result.error);
      throw new Error("Invalid product data");
    }

    return result.data as Product;
  } catch (error) {
    console.error("Get Product Error:", error);
    throw new Error("دریافت محصول با خطا مواجه شد.");
  }
}
