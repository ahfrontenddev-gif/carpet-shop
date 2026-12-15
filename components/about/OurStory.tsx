import { ArrowLeft, Link } from "lucide-react";

const OurStory = () => {
  return (
    <section className="mt-12 grid items-center gap-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl">
        <img
          src="/images/about/artisan.png"
          alt="هنر بافت فرش ایرانی"
          className="h-[320px] w-full object-cover md:h-[390px]"
        />
      </div>

      <div className="relative py-5">
        <span className="text-sm font-bold text-[var(--color-gold)]">
          ما که هستیم؟
        </span>

        <h2 className="mt-4 text-2xl font-black leading-relaxed text-[var(--color-forest)] md:text-3xl">
          قالی‌خانه؛ همراه خانه‌های ایرانی
        </h2>

        <p className="mt-5 text-sm leading-9 text-stone-600">
          قالی‌خانه با هدف حفظ اصالت هنر ایرانی و ارائه بهترین فرش‌های دستباف و
          ماشینی، فعالیت خود را آغاز کرده است. ما در قالی‌خانه باور داریم که فرش
          فقط یک کالا نیست، بلکه بخشی از فرهنگ، هنر و زندگی ایرانی است.
        </p>

        <p className="mt-4 text-sm leading-9 text-stone-600">
          با سال‌ها تجربه و تعهد به کیفیت، همواره در کنار شما هستیم تا زیبایی و
          اصالت را به خانه‌هایتان هدیه دهیم.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-3 rounded-full bg-[var(--color-forest)] px-7 py-3 text-sm font-bold text-white transition hover:opacity-90"
        >
          بیشتر بخوانید
          <ArrowLeft size={17} />
        </Link>
      </div>
    </section>
  );
};

export default OurStory;
