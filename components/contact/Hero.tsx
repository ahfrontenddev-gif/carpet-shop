import { ArrowLeft, MessageCircle } from 'lucide-react'
import Link from 'next/link'

const Hero = () => {
  return (
      <section className="relative overflow-hidden rounded-3xl bg-[var(--color-forest)] px-8 py-14 md:px-16">
        <div className="relative z-10 max-w-xl text-white">
          <span className="text-sm font-medium text-[var(--color-gold)]">
            همراه شما هستیم
          </span>

          <h1 className="mt-5 text-3xl font-black md:text-4xl">
            با ما در ارتباط باشید
          </h1>

          <p className="mt-5 text-sm leading-8 text-white/70">
            سوالی دارید یا به راهنمایی نیاز دارید؟
            تیم قالی‌خانه آماده پاسخگویی به شماست.
          </p>

          <Link
            href="/products"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[var(--color-cream)] px-6 py-3 text-sm font-bold text-[var(--color-forest)]"
          >
            مشاهده محصولات
            <ArrowLeft size={17} />
          </Link>
        </div>

        <div className="absolute -left-20 -top-32 size-96 rounded-full border border-white/10" />
        <div className="absolute -left-10 -top-20 size-80 rounded-full border border-white/10" />

        <MessageCircle
          size={170}
          strokeWidth={0.6}
          className="absolute bottom-5 left-20 text-white/10"
        />
      </section>
  )
}

export default Hero