import "server-only";

import { CARTS_TABLE_ID, DATABASE_ID, tablesDB } from "@/lib/appwrite";
import { ID, Query } from "node-appwrite";
import { z } from "zod";
import type { Cart } from "@/types/cart";

const cartSchema = z.object({
  $id: z.string(),
  userId: z.string(),
  productId: z.string(),
  quantity: z.number(),
});

export async function getCarts(userId: string): Promise<Cart[]> {
  try {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      queries: [
        Query.equal("userId", userId),
        Query.orderDesc("$createdAt"),
      ],
    });

    const result = cartSchema.array().safeParse(response.rows);

    if (!result.success) {
      console.error("Cart Validation Error:", result.error);
      throw new Error("Invalid cart data");
    }

    return result.data;
  } catch (error) {
    console.error("Get Carts Error:", error);
    throw new Error("دریافت سبد خرید با خطا مواجه شد.");
  }
}
export async function clearCart(userId: string) {
  try {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      queries: [Query.equal("userId", userId)],
    });

    await Promise.all(
      response.rows.map((item) =>
        tablesDB.deleteRow({
          databaseId: DATABASE_ID,
          tableId: CARTS_TABLE_ID,
          rowId: item.$id,
        }),
      ),
    );

    return true;
  } catch (error) {
    console.error("Clear Cart Error:", error);
    throw new Error("خالی کردن سبد خرید ناموفق بود.");
  }
}
export async function increaseQuantity(cartId: string, userId: string) {
  try {
    const cart = await tablesDB.getRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
    });

    if (cart.userId !== userId) {
      throw new Error("دسترسی غیرمجاز");
    }

    return await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
      data: {
        quantity: cart.quantity + 1,
      },
    });
  } catch (error) {
    console.error("Increase Quantity Error:", error);
    throw new Error("افزایش تعداد محصول ناموفق بود.");
  }
}
export async function decreaseQuantity(cartId: string, userId: string) {
  try {
    const cart = await tablesDB.getRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
    });

    if (cart.userId !== userId) {
      throw new Error("دسترسی غیرمجاز");
    }

    if (cart.quantity <= 1) {
      return null;
    }

    return await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
      data: {
        quantity: cart.quantity - 1,
      },
    });
  } catch (error) {
    console.error("Decrease Quantity Error:", error);
    throw new Error("کاهش تعداد محصول ناموفق بود.");
  }
}
export async function removeItemCart(cartId: string, userId: string) {
  try {
    const cart = await tablesDB.getRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
    });

    if (cart.userId !== userId) {
      throw new Error("دسترسی غیرمجاز");
    }

    await tablesDB.deleteRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: cartId,
    });

    return true;
  } catch (error) {
    console.error("Remove Cart Item Error:", error);
    throw new Error("حذف محصول از سبد خرید ناموفق بود.");
  }
}export async function addProduct(productId: string, userId: string) {
  try {
    const existing = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      queries: [
        Query.equal("userId", userId),
        Query.equal("productId", productId),
      ],
    });

    if (existing.rows.length > 0) {
      const cart = existing.rows[0];

      return await tablesDB.updateRow({
        databaseId: DATABASE_ID,
        tableId: CARTS_TABLE_ID,
        rowId: cart.$id,
        data: {
          quantity: cart.quantity + 1,
        },
      });
    }

    return await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: CARTS_TABLE_ID,
      rowId: ID.unique(),
      data: {
        userId,
        productId,
        quantity: 1,
      },
    });
  } catch (error) {
    console.error("Add Product Error:", error);
    throw error;
  }
}