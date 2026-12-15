import { Gem, Headset, ShieldCheck, Truck } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "ضمانت اصالت کالا",
    description: "تضمین کیفیت و اصالت فرش‌ها",
  },
  {
    icon: Headset,
    title: "پشتیبانی حرفه‌ای",
    description: "پاسخگویی سریع و همراهی همیشگی",
  },
  {
    icon: Truck,
    title: "ارسال به سراسر کشور",
    description: "با بسته‌بندی مطمئن",
  },
  {
    icon: Gem,
    title: "تجربه خرید مطمئن",
    description: "خرید آسان و لذت‌بخش",
  },
];

const Features = () => {
  return (
    <section className="mt-14 rounded-3xl border border-[#EADBC8] bg-[#F3E7D5] px-5 py-9 md:px-10">
      <div className="mb-8 flex items-center justify-center gap-5">
        <span className="hidden h-px w-32 bg-[var(--color-gold)] md:block" />
        <h2 className="text-2xl font-black text-[var(--color-forest)]">
          چرا قالی‌خانه؟
        </h2>
        <span className="hidden h-px w-32 bg-[var(--color-gold)] md:block" />
      </div>

      <div className="grid grid-cols-2 gap-7 md:grid-cols-4">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className={`flex flex-col items-center text-center ${
                index !== 0
                  ? "md:border-r md:border-[var(--color-gold)]/40"
                  : ""
              }`}
            >
              <Icon
                size={38}
                strokeWidth={1.5}
                className="text-[var(--color-forest)]"
              />

              <h3 className="mt-4 font-bold text-[var(--color-forest)]">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-7 text-stone-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
