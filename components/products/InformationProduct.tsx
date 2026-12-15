import { Star } from "lucide-react";
import Client from "./Client";
import type { Product } from "@/types/product";

type Props = {
  data: Product;
};

const InformationProduct = ({ data }: Props) => {
  return (
    <div className="flex flex-col">
      <h1 className="mt-5 text-4xl font-black text-[var(--color-forest)]">
        {data.name}
      </h1>

      <p className="mt-3 text-xl text-stone-500">{data.description}</p>

      <div className="mt-5 flex items-center gap-2 text-sm">
        <Star size={19} fill="#ffde20" color="#ffde20" />
        <span className="font-bold">۴.۸</span>
      </div>

      <div className="mt-7 border-b border-stone-200 pb-6">
        <p className="mt-2 text-3xl font-black text-[var(--color-forest)]">
          {data.price.toLocaleString("fa-IR")}
          <span className="mr-2 text-base font-medium">تومان</span>
        </p>
      </div>

      <div className="mt-7">
        <h3 className="mb-4 font-bold">ابعاد:</h3>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full border border-[var(--color-forest)] bg-[var(--color-forest)] px-5 py-3 text-sm text-white">
            {data.size}
          </button>
        </div>
      </div>

      <Client data={data} />
    </div>
  );
};

export default InformationProduct;