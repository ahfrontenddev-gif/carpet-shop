import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const Heritage = () => {
  return (
    <section className="mt-14 grid items-center gap-8 md:grid-cols-2">
      <div className="order-2 md:order-1">
        <span className="text-sm font-bold text-[var(--color-gold)]">
          میراثی ماندگار
        </span>

        <h2 className="mt-4 text-2xl font-black leading-relaxed text-[var(--color-forest)] md:text-3xl">
          فرشی فراتر از یک کالا
        </h2>

        <p className="mt-5 text-sm leading-9 text-stone-600">
          فرش ایرانی، نمادی از هنر، ذوق و خلاقیت است که قرن‌هاست در خانه‌های ما
          جای دارد. در قالی‌خانه تلاش می‌کنیم این میراث گران‌بها را با کیفیتی
          بی‌نظیر و قیمتی منصفانه در دسترس شما قرار دهیم.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-[var(--color-forest)] px-7 py-3 text-sm font-bold text-[var(--color-forest)] transition hover:bg-white"
        >
          مشاهده محصولات
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="order-1 overflow-hidden rounded-[45px_20px_20px_45px] md:order-2">
        <img
          src="/images/about/rugs.png"
          alt="مجموعه فرش‌های ایرانی"
          className="h-[300px] w-full object-cover md:h-[350px]"
        />
      </div>
    </section>
  );
};

export default Heritage;
