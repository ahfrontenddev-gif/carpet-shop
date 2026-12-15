import { NextResponse } from "next/server";
import { clearCart } from "@/services/cartService";
import { getAuthenticatedUser } from "@/lib/auth";

export async function DELETE() {
  try {
    const user = await getAuthenticatedUser();

    await clearCart(user.$id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Clear Cart API Error:", error);

    return NextResponse.json(
      { message: "Clear cart failed" },
      { status: 500 }
    );
  }
}