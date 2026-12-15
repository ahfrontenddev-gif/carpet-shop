import { Gift, Headphones, Settings, ShieldCheck, Truck } from "lucide-react";
import Image from "next/image";

const data = [
  { icon: Gift, title: "جوایز ویژه", desc: "مخصوص خریداران" },
  { icon: Settings, title: "ضمانت کالا", desc: "با تضمین کیفیت" },
  { icon: Headphones, title: "پشتیبانی ۲۴ ساعته", desc: "پاسخگویی حرفه‌ای" },
  { icon: ShieldCheck, title: "پرداخت امن", desc: "با درگاه معتبر" },
  { icon: Truck, title: "ارسال سریع", desc: "در کوتاه‌ترین زمان" },
];

const Services = () => {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="relative  rounded-3xl border border-(--color-beige) bg-(--color-cream) px-5 py-8 shadow-sm sm:px-8 lg:rounded-[40px] lg:px-12">
        <div className="pointer-events-none absolute -left-[7%] top-0 h-full opacity-70">
          <Image
            src="/images/layout/border-l.png"
            width={100}
            height={120}
            alt=""
            className="h-full w-auto object-cover"
          />
        </div>

        <div className="pointer-events-none absolute -right-[7%] top-0 h-full opacity-70">
          <Image
            src="/images/layout/border-r.png"
            width={100}
            height={120}
            alt=""
            className="h-full w-auto object-cover"
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {data.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative flex items-center justify-center gap-4 border-b border-(--color-beige) pb-5 last:border-0 last:pb-0 sm:border-b-0 sm:pb-0 lg:flex-col lg:gap-3 lg:border-l lg:border-(--color-beige) lg:py-2 lg:last:border-l-0"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-(--color-forest) text-(--color-gold) transition duration-300 hover:-translate-y-1 hover:shadow-md sm:size-14">
                  <Icon size={25} strokeWidth={1.7} />
                </div>

                <div className="flex-1 lg:text-center">
                  <h3 className="text-sm font-bold text-(--color-forest) sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-(--color-brown) sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
