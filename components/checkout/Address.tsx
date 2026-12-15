import { MapPin } from "lucide-react";

const Address = () => {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 md:p-3">
      <div className="mb-3 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--color-cream)] p-3 text-[var(--color-forest)]">
          <MapPin size={21} />
        </div>
        <div>
          <h2 className="font-bold text-xl text-[var(--color-forest)]">
            آدرس تحویل سفارش
          </h2>
          <p className="mt-0.5 text-2xs text-stone-700">
            آدرس دقیق محل دریافت فرش
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-bold">استان</label>
          <select className="w-full rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-3 text-sm outline-none focus:border-[var(--color-gold)]">
            <option>انتخاب استان</option>
            <option>تهران</option>
            <option>خراسان رضوی</option>
            <option>اصفهان</option>
            <option>فارس</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold">شهر</label>
          <input
            type="text"
            placeholder="نام شهر"
            className="w-full rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-1 text-sm outline-none focus:border-[var(--color-gold)]"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-bold">آدرس کامل</label>
          <textarea
            rows={2}
            placeholder="خیابان، کوچه، پلاک و واحد..."
            className="w-full resize-none rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-1 text-sm outline-none focus:border-[var(--color-gold)]"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold">کد پستی</label>
          <input
            type="text"
            placeholder="۱۰ رقم"
            dir="ltr"
            className="w-full rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-1 text-sm text-right outline-none focus:border-[var(--color-gold)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Address;
