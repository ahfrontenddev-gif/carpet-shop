import { UserRound } from 'lucide-react'

const CustomerInformation = () => {
  return (
      <section className="rounded-3xl border border-stone-200 bg-white p-6 md:p-3">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-xl bg-[var(--color-cream)] p-3 text-[var(--color-forest)]">
            <UserRound size={21} />
          </div>
          <div>
            <h2 className="font-bold text-xl text-[var(--color-forest)]">
              اطلاعات خریدار
            </h2>
            <p className="mt-1 text-sm text-stone-700">
              مشخصات دریافت‌کننده سفارش
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold">
              نام و نام خانوادگی
            </label>
            <input
              type="text"
              required
              placeholder="نام کامل"
              className="w-full rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-1 text-sm outline-none transition focus:border-[var(--color-gold)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              شماره موبایل
            </label>
            <input
              type="tel"
              placeholder="۰۹۱۲۱۲۳۴۵۶۷"
              required
              dir="ltr"
              className="w-full rounded-xl border border-stone-500 bg-[#FFFDFA] px-4 py-1 text-sm text-right outline-none transition focus:border-[var(--color-gold)]"
            />
          </div>
        </div>
      </section>
  )
}

export default CustomerInformation