import { ChevronLeft, ShieldCheck } from "lucide-react";

const OrderSummary = () => {
  return (
    <aside className="space-y-5 lg:sticky lg:top-6">
      <section className="rounded-3xl border border-stone-200 bg-white p-6">
        <h2 className="mb-6 text-lg font-black text-[var(--color-forest)]">
          خلاصه سفارش
        </h2>

        <div className="my-6 border-t border-stone-100" />

        <div className="space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-stone-500">جمع محصولات</span>
            {/* <span>{formatPrice(subtotal)}</span> */}
          </div>

          <div className="flex justify-between">
            <span className="text-stone-500">هزینه ارسال</span>
            <span className="font-bold text-[var(--color-forest)]">
              {/* {shippingPrice === 0 ? "رایگان" : formatPrice(shippingPrice)} */}
            </span>
          </div>
        </div>

        <div className="my-6 border-t border-dashed border-stone-200" />

        <div className="flex items-center justify-between">
          <span className="font-bold">مبلغ نهایی</span>
          <span className="text-xl font-black text-[var(--color-forest)]">
            {/* {formatPrice(total)} */}
          </span>
        </div>

        <button
          type="button"
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-forest)] py-4 font-bold text-white transition hover:opacity-90"
        >
          ثبت و پرداخت سفارش
          <ChevronLeft size={18} />
        </button>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-stone-400">
          <ShieldCheck size={17} />
          پرداخت امن و محافظت از اطلاعات شما
        </div>
      </section>
    </aside>
  );
};

export default OrderSummary;
