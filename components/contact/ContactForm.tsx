import { Send } from "lucide-react";

const ContactForm = () => {
  return (
    <div className="rounded-3xl border border-[#EADBC8] bg-white p-6 md:p-9">
      <div className="mb-8">
        <span className="text-sm font-bold text-[var(--color-gold)]">
          ارسال پیام
        </span>

        <h2 className="mt-3 text-2xl font-black text-[var(--color-forest)]">
          پیام خود را برای ما بنویسید
        </h2>

        <p className="mt-3 text-sm text-stone-500">
          فرم زیر را تکمیل کنید تا با شما ارتباط بگیریم.
        </p>
      </div>

      {2==2 ? (
        <div className="rounded-2xl bg-[var(--color-cream)] p-8 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[var(--color-forest)] text-white">
            <Send size={25} />
          </div>

          <h3 className="mt-5 font-bold text-[var(--color-forest)]">
            پیام شما ثبت شد
          </h3>

          <p className="mt-2 text-sm text-stone-500">
            از ارتباط شما با قالی‌خانه سپاسگزاریم.
          </p>

          <button
            className="mt-5 text-sm font-bold text-[var(--color-forest)] underline"
          >
            ارسال پیام جدید
          </button>
        </div>
      ) : (
        <form className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-bold">
                نام و نام خانوادگی
              </label>

              <input
                required
                type="text"
                placeholder="نام شما"
                className="w-full rounded-xl border border-stone-200 bg-[#FFFDFA] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-gold)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold">شماره تماس</label>

              <input
                required
                type="tel"
                placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                dir="ltr"
                className="w-full rounded-xl border border-stone-200 bg-[#FFFDFA] px-4 py-3 text-right text-sm outline-none transition focus:border-[var(--color-gold)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">ایمیل</label>

            <input
              type="email"
              placeholder="example@email.com"
              dir="ltr"
              className="w-full rounded-xl border border-stone-200 bg-[#FFFDFA] px-4 py-3 text-left text-sm outline-none transition focus:border-[var(--color-gold)]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">موضوع پیام</label>

            <select
              required
              defaultValue=""
              className="w-full rounded-xl border border-stone-200 bg-[#FFFDFA] px-4 py-3 text-sm outline-none focus:border-[var(--color-gold)]"
            >
              <option value="" disabled>
                انتخاب موضوع
              </option>
              <option>پیگیری سفارش</option>
              <option>مشاوره خرید</option>
              <option>انتقاد و پیشنهاد</option>
              <option>سایر موارد</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">متن پیام</label>

            <textarea
              required
              rows={5}
              placeholder="پیام خود را بنویسید..."
              className="w-full resize-none rounded-xl border border-stone-200 bg-[#FFFDFA] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-gold)]"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[var(--color-forest)] py-4 font-bold text-white transition hover:opacity-90"
          >
            ارسال پیام
            <Send size={18} />
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
