import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Hero() {
  return (
    <section className="container py-7 md:py-10">
      <div className="relative min-h-[390px] overflow-hidden rounded-[28px] bg-[#e8dccb] md:min-h-[500px]">
        <Image
          src="/images/hero/hero.jpg"
          alt="فرش ایرانی در دکوراسیون داخلی"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1200px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#203b2b]/75 via-[#203b2b]/15 to-transparent" />
        <div className="relative z-10 flex min-h-[390px] max-w-xl flex-col justify-center px-7 py-12 text-white md:min-h-[500px] md:px-16">
          <span className="mb-4 text-sm text-[#f0d4a8]">اصالت هنر ایرانی در خانه شما</span>
          <h1 className="text-3xl leading-[1.6] font-black md:text-5xl">
            زیبایی ماندگار،<br />زیر پای لحظه‌های شما
          </h1>
          <p className="mt-4 max-w-md text-sm leading-8 text-white/85 md:text-base">
            مجموعه‌ای از فرش‌های چشم‌نواز با طرح‌ها و رنگ‌های متنوع؛ برای ساختن فضایی گرم و دلنشین.
          </p>
          <Link href="/products" className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-bold text-white transition hover:brightness-110">
            مشاهده محصولات <ArrowLeft size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
