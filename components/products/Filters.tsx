"use client";
import { SlidersHorizontal } from "lucide-react";
import FilterButtonSubmit from "./FilterButtonSubmit";
import { useRouter } from "next/navigation";
import PriceRange from "./PriceRange";

const category = ["dast", "mach", "mode", "clac"];
const colors = ["blue", "red", "white", "pink"];
const sizes = ["xs", "sm", "md", "lg"];

const Filters = () => {
  const router = useRouter();
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();

    form.getAll("category").forEach((item) => {
      params.append("category", item.toString());
    });

    params.set("price", form.get("price")?.toString() || "");

    form.getAll("color").forEach((item) => {
      params.append("color", item.toString());
    });

    form.getAll("size").forEach((item) => {
      params.append("size", item.toString());
    });

    router.push(`/products?${params.toString()}`);
  };
  return (
    <aside className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="mb-6 flex items-center gap-2 font-bold">
        <SlidersHorizontal size={18} />
        فیلتر محصولات
      </h3>

      <form onSubmit={onSubmit}>
        <div className="border-b border-stone-100 pb-5">
          <h4 className="mb-4 font-bold">دسته‌بندی‌ها</h4>
          {["فرش دستباف", "فرش ماشینی", "فرش مدرن", "فرش کلاسیک"].map(
            (item, i) => (
              <label
                key={item}
                className="mb-3 flex cursor-pointer items-center justify-between text-sm text-stone-600"
              >
                {item}
                <input
                  type="checkbox"
                  name="category"
                  value={category[i - 1]}
                  className="accent-[var(--color-forest)]"
                />
              </label>
            ),
          )}
        </div>

        <PriceRange />

        <div className="border-b border-stone-100 py-5">
          <h4 className="mb-4 font-bold">رنگ‌بندی</h4>
          <div className="flex flex-wrap gap-3">
            {["#8B2925", "#EADBC8", "#203B2B", "#263447", "#A66B3F"].map(
              (color, i) => (
                <button
                  key={color}
                  value={colors[i - 1]}
                  name="color"
                  aria-label={`رنگ ${color}`}
                  className="size-7 rounded-full border-2 border-white shadow ring-1 ring-stone-200"
                  style={{ backgroundColor: color }}
                />
              ),
            )}
          </div>
        </div>

        <div className="pt-5">
          <h4 className="mb-4 font-bold">ابعاد</h4>
          {["۱ × ۱.۵", "۱.۵ × ۲.۲", "۲ × ۳", "۳ × ۴"].map((item, i) => (
            <label
              key={item}
              className="mb-3 flex cursor-pointer items-center justify-between text-sm text-stone-600"
            >
              {item}
              <input
                type="checkbox"
                value={sizes[i - 1]}
                name="size"
                className="accent-[var(--color-forest)]"
              />
            </label>
          ))}
        </div>

        <FilterButtonSubmit />
      </form>
    </aside>
  );
};

export default Filters;
