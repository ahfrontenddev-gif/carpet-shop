import { Clock, MapPin } from "lucide-react";

const Address = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#F3E7D5] p-7 md:p-9">
        <div className="flex size-12 items-center justify-center rounded-xl bg-white text-[var(--color-forest)]">
          <MapPin size={24} />
        </div>

        <h2 className="mt-5 text-xl font-black text-[var(--color-forest)]">
          به ما سر بزنید
        </h2>

        <p className="mt-4 text-sm leading-8 text-stone-600">
          تهران، خیابان ولیعصر، آدرس دقیق فروشگاه را در این قسمت قرار دهید.
        </p>

        <div className="mt-6 flex items-center gap-3 border-t border-[var(--color-gold)]/30 pt-5 text-sm text-[var(--color-forest)]">
          <Clock size={19} />
          شنبه تا پنجشنبه، ۹ تا ۲۰
        </div>
      </div>

      <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-3xl border border-[#EADBC8] bg-[#E9E0D1]">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute left-0 top-1/3 h-5 w-full rotate-12 bg-white" />
          <div className="absolute left-1/3 top-0 h-full w-5 rotate-12 bg-white" />
          <div className="absolute right-1/4 top-0 h-full w-4 -rotate-12 bg-white" />
          <div className="absolute bottom-1/4 left-0 h-4 w-full -rotate-6 bg-white" />
        </div>

        <div className="relative flex flex-col items-center gap-3">
          <div className="flex size-14 items-center justify-center rounded-full bg-[var(--color-forest)] text-white shadow-lg">
            <MapPin size={27} />
          </div>

          <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[var(--color-forest)] shadow">
            موقعیت فروشگاه
          </span>
        </div>
      </div>
    </div>
  );
};

export default Address;
