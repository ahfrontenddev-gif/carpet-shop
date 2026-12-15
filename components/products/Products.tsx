import { getImageUrl } from "@/services/storageService";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddtoCart";

type Product = {
  $id: string;
  name: string;
  price: number;
  img: string;
  slug: string;
};

type Props = {
  products: Product[];
};

const Products = ({ products }: Props) => {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <article
          key={product.$id}
          className="group overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-(--color-cream)">
            {product.img && (
              <Image
                src={getImageUrl(product.img)}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            )}

            <span className="absolute right-3 top-3 rounded-full bg-(--color-forest) px-3 py-1 text-xs text-white">
              جدید
            </span>
          </div>

          <div className="flex flex-col justify-between px-1 pt-4">
            <div>
              <Link href={`/products/${product.slug}`}>
                <h3 className="font-bold text-(--color-forest) transition hover:text-(--color-gold)">
                  {product.name}
                </h3>
              </Link>

              <p className="mt-3 font-bold text-(--color-forest)">
                {product.price.toLocaleString("fa-IR")} تومان
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <AddToCart productId={product.$id} />

              <Link
                href={`/products/${product.$id}`}
                aria-label="مشاهده محصول"
                className="rounded-full border border-stone-200 p-3 text-(--color-forest) transition hover:bg-(--color-cream)"
              >
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default Products;