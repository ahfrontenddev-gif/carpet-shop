const Banner = () => {
  return (
    <section className="relative mb-10 flex min-h-48 items-center overflow-hidden rounded-3xl bg-[var(--color-forest)] px-8 py-10 md:px-14">
      <div className="relative z-10 max-w-lg text-[var(--color-cream)]">
        <span className="text-sm text-[var(--color-gold)]">
          مجموعه قالی‌خانه
        </span>
        <h1 className="mt-3 text-3xl font-black md:text-4xl">تمام فرش‌ها</h1>
        <p className="mt-3 text-sm text-white/70">
          انتخابی خاص برای خانه‌ای زیباتر
        </p>
      </div>
      <div className="absolute -left-10 -top-24 size-80 rounded-full border border-white/10" />
      <div className="absolute -left-20 -top-16 size-96 rounded-full border border-white/10" />
    </section>
  );
};

export default Banner;
