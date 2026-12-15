import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section className="relative flex min-h-[220px] items-center overflow-hidden rounded-3xl bg-[var(--color-forest)] px-8 py-12 md:px-16">
      <div className="absolute inset-0">
        <img
          src="/images/about/about-hero.png"
          alt="فرش ایرانی"
          className="h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[var(--color-forest)] via-[var(--color-forest)]/80 to-transparent" />
      </div>

      <div className="relative z-10 text-white">
        <div className="mb-5 flex items-center gap-2 text-sm text-white/60">
          <Link href="/">خانه</Link>
          <span>‹</span>
          <span>درباره ما</span>
        </div>

        <h1 className="text-4xl font-black md:text-5xl">درباره ما</h1>

        <p className="mt-5 text-sm text-white/80 md:text-base">
          روایتی از هنر، اصالت و اعتماد
        </p>
      </div>
    </section>
  );
};

export default Hero;
