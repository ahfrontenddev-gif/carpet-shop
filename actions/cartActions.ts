"use server";

import {
  addProduct,
  decreaseQuantity,
  increaseQuantity,
  removeItemCart,
} from "@/services/cartService";
import { getAuthenticatedUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { getCarts } from "@/services/cartService";

export async function increaseCartAction(cartId: string) {
  const user = await getAuthenticatedUser();

  await increaseQuantity(cartId, user.$id);

  revalidatePath("/cart");
}

export async function decreaseCartAction(cartId: string) {
  const user = await getAuthenticatedUser();

  await decreaseQuantity(cartId, user.$id);

  revalidatePath("/cart");
}

export async function removeCartAction(cartId: string) {
  const user = await getAuthenticatedUser();

  await removeItemCart(cartId, user.$id);

  revalidatePath("/cart");
}

export async function addProductAction(productId: string) {
  const user = await getAuthenticatedUser();

  await addProduct(productId, user.$id);

  revalidatePath("/cart");

  return { success: true };
}

export async function getCartCountAction() {
  try {
    const user = await getAuthenticatedUser();
    const carts = await getCarts(user.$id);

    return carts.reduce((total, item) => total + item.quantity, 0);
  } catch {
    return 0;
  }
}
