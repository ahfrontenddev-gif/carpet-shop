import { ArrowLeft, MessageCircleMore, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import AddToCart from "../products/AddtoCart";
import Link from "next/link";
import type { Product } from "@/types/product";

type Props = {
  product: Product;
};

const FeaturedProduct = ({ product }: Props) => {
  return (
    <article
      key={product.$id}
      className="shrink-0 relative flex items-center flex-nowrap gap-2 items-start gap-3 overflow-hidden rounded-2xl bg-[snow] shadow-xl p-3"
    >
      <span className="flex text-white text-xs absolute top-1.5 left-1.5 p-1.5 items-center gap-1 bg-(--color-gold) rounded-4xl ">
        پرفروش
        <Sparkles size={16} />
      </span>
      <img
        className="absolute top-0 right-0 w-[10%]"
        src="/images/layout/border-product-t-r.png"
      />
      <img
        className="absolute bottom-0 left-0 w-[10%]"
        src="/images/layout/border-product-b-l.png"
      />
      <div className="flex z-10 flex-col gap-2">
        <h6 className="!font-bold ">{product.name}</h6>
        <p className="text-xs text-(--color-text-muted)">
          ترکیبی از اصالت کیفیت و زیبایی
        </p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs text-(--color-text-secondary)">
            <MessageCircleMore size={18} />
            {Number(5).toLocaleString("fa-IR")} نظر
          </span>

          <span className="flex items-center gap-1">
            <Star size={16} className="text-(--warning)" fill="currentColor" />
            <span className="text-xs font-bold">4.8</span>
          </span>
        </div>
        <hr className="border-(--color-beige)" />
        <h6 className="text-sm line-through text-(--color-text-muted)">
          {Number(product.price + 20000).toLocaleString("fa-IR")} تومان
        </h6>
        <span className="flex items-center gap-3">
          <h6 className="!font-bold text-nowrap">
            {Number(product.price).toLocaleString("fa-IR")} تومان
          </h6>
          <span className="text-(--color-gold-dark) bg-(--color-gold)/40 font-bold text-xs rounded-4xl p-2 flex items-center text-nowrap">
            %{Number(21).toLocaleString("fa-IR")} تخفیف
          </span>
        </span>
        <span className="flex items-center gap-2">
          <AddToCart productId={product.$id} />

          <Link
            href={`/products/${product.$id}`}
            aria-label="مشاهده محصول"
            className="flex size-11 shrink-0 items-center justify-center rounded-full border border-(--color-beige) bg-(--color-cream) text-(--color-forest) transition-all duration-300 hover:border-(--color-gold) hover:bg-(--color-gold) hover:text-white"
          >
            <ArrowLeft size={19} strokeWidth={1.8} />
          </Link>
        </span>
      </div>
      <div className="z-10 my-auto">
        <Image
          src="/images/product.png"
          alt="product"
          width={220}
          height={220}
          className="rounded-xl object-cover"
        />
      </div>
    </article>
  );
};

export default FeaturedProduct;
