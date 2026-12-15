import Link from "next/link";
import {
  ArrowLeft,
} from "lucide-react";
import FeaturedProduct from "./FeaturedProduct";
import { getProducts } from "@/services/productService";

export default async function FeaturedProducts() {
  const products = await getProducts()
  return (
    <section className="">
      <div className="container overflow-hidden">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <span className="text-sm text-[var(--color-gold)]">
              پیشنهاد قالی‌خانه
            </span>
            <h2 className="mt-2 text-2xl font-black text-[var(--color-forest)] md:text-3xl">
              محصولات منتخب
            </h2>
            <p className="mt-3 text-sm text-stone-500">
              چند انتخاب زیبا برای شروع گشت‌وگذار شما
            </p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-2 text-sm font-bold text-[var(--color-forest)] sm:flex"
          >
            همه محصولات <ArrowLeft size={16} />
          </Link>
        </div>
        <div className="flex items-center flex-nowrap gap-4 md:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <FeaturedProduct key={product.$id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
