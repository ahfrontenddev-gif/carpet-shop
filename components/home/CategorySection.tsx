import Image from "next/image";
import Link from "next/link";

const categories = [
  { title: "فرش کلاسیک", subtitle: "طرح‌های اصیل و ماندگار", color: "#d9c4a8", 
    img:"/images/categories/farsh-classic-square.jpg"
  },
  {
    title: "فرش مدرن",
    subtitle: "سادگی برای خانه‌های امروزی",
    color: "#b8bda4",
    img:"/images/categories/farsh-modern-square.jpg"
  },
  { title: "فرش دستباف", subtitle: "هنر دست و ظرافت ایرانی", color: "#c9a28b", 
    img:"/images/categories/farsh-dastbaf-square.jpg"
  },
  { title: "فرش ماشینی", subtitle: "تنوع طرح و اندازه", color: "#c8b9a5",
    img:"/images/categories/farsh-mashini-square.jpg"
   },
];

export default function CategorySection() {
  return (
    <section className="container section-space">
      <div className="mb-3 text-center">
        <span className="text-sm text-[var(--color-gold)]">
          انتخاب بر اساس سلیقه شما
        </span>
        <h2 className="text-2xl font-black text-[var(--color-forest)] md:text-3xl">
          دسته‌بندی فرش‌ها
        </h2>
        <p className="text-sm leading-7 text-stone-500">
          از نقش‌های اصیل ایرانی تا طرح‌های مدرن و مینیمال
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {categories.map((category) => (
          <article
            key={category.title}
            className="overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <Link href="/products">
            <div
              className="aspect-[4/3]"
              style={{ backgroundColor: category.color }}
            >
              <Image src={category.img} alt="catogery" width={100} height={100} className="min-w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-[var(--color-forest)]">
                {category.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-stone-500">
                {category.subtitle}
              </p>
            </div></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
