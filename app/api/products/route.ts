import { getProducts } from "@/services/productService";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json(products);
  } catch (error) {
    console.error("Products API Error", error);

    return NextResponse.json(
      { message: "دریافت محصولات با خطا مواجه شد" },
      { status: 500 },
    );
  }
}
