import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-forest)] py-12 mt-12 text-[var(--color-white)]">
      <div className="container grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <Image
            src="/images/logo/logo.png"
            alt="logo"
            width={200}
            height={100}
          />
        </div>
        <div>
          <h4 className="mb-3 font-bold">دسترسی سریع</h4>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link href="/products">فروشگاه</Link>
            <Link href="/about">درباره ما</Link>
            <Link href="/contact">تماس با ما</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-bold">ارتباط با ما</h4>
          <p className="text-sm leading-8 text-white/70">
            پشتیبانی و پاسخ‌گویی به پرسش‌های شما
          </p>
        </div>
      </div>
      <div className="container mt-10 border-t border-white/15 pt-5 text-xs text-white/50">
        © تمامی حقوق برای قالی‌خانه محفوظ است.
      </div>
    </footer>
  );
}
