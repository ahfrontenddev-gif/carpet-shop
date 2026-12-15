import { Clock, Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "شماره تماس",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
    detail: "شنبه تا پنجشنبه",
  },
  {
    icon: Mail,
    title: "ایمیل",
    value: "info@ghalikhaneh.ir",
    detail: "پاسخگویی در کوتاه‌ترین زمان",
  },
  {
    icon: MapPin,
    title: "آدرس",
    value: "تهران، خیابان ولیعصر",
    detail: "برای مراجعه حضوری",
  },
  {
    icon: Clock,
    title: "ساعات پاسخگویی",
    value: "۹ صبح تا ۸ شب",
    detail: "شنبه تا پنجشنبه",
  },
];
const ContactInfo = () => {
  return (
    <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {contactInfo.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="rounded-2xl border border-[#EADBC8] bg-white p-6"
          >
            <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--color-cream)] text-[var(--color-forest)]">
              <Icon size={23} strokeWidth={1.6} />
            </div>

            <h2 className="mt-5 font-bold text-[var(--color-forest)]">
              {item.title}
            </h2>

            <p className="mt-3 text-sm font-bold text-stone-700">
              {item.value}
            </p>

            <p className="mt-2 text-xs text-stone-400">{item.detail}</p>
          </article>
        );
      })}
    </section>
  );
};

export default ContactInfo;
