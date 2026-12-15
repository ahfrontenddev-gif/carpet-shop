import { Headset } from "lucide-react";

const SupportBanner = () => {
  return (
    <section className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[var(--color-forest)] p-8 text-center text-white md:flex-row md:px-12 md:text-right">
      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10">
          <Headset size={28} className="text-[var(--color-gold)]" />
        </div>

        <div>
          <h2 className="font-bold">نیاز به راهنمایی دارید؟</h2>

          <p className="mt-2 text-sm text-white/60">
            تیم پشتیبانی قالی‌خانه همراه شماست.
          </p>
        </div>
      </div>

      <a
        href="tel:02112345678"
        className="rounded-full bg-[var(--color-cream)] px-7 py-3 text-sm font-bold text-[var(--color-forest)]"
      >
        تماس با پشتیبانی
      </a>
    </section>
  );
};

export default SupportBanner;
