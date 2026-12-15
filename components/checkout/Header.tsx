import { ChevronLeft } from 'lucide-react'

const Header = () => {
  return (
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-stone-400">
          <span>سبد خرید</span>
          <ChevronLeft size={15} />
          <span className="font-bold text-[var(--color-forest)]">
            تکمیل سفارش
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-black text-[var(--color-forest)]">
          تکمیل سفارش
        </h1>

        <p className="mt-2 text-sm text-stone-500">
          اطلاعات خود را وارد کنید تا سفارش شما ثبت شود.
        </p>
      </div>
  )
}

export default Header