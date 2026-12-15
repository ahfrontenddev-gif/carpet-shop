import { MessageSquare, MoveLeft } from "lucide-react";

const DiscountSection = () => {
  return (
    <section className="container">
      <div className="w-full overflow-hidden rounded-4xl relative">
        <img
          src="/images/banners/discount-sec.png"
          className="w-full object-cover"
          alt=""
        />
        <div className="absolute h-full right-0 top-0 pr-10 flex items-center">
          <span className="relative flex items-center justify-center">
            <MessageSquare className="text-white" fill="currentColor" size={150} strokeWidth={1} />
            <span className="absolute font-bold text-lg p-2 text-center">تا 30% تخفیف ویژه</span>
          </span>
          <span className="flex flex-col gap text-cream items-center">
            <h4 className="text-4xl font-bold">تخفیف ویژه به مناسبت عید نوروز</h4>
            <p>فرصت عالی برای خرید فرش های ایرانی</p>
            <button className="bg-(--color-beige) text-(--color-forest-dark) rounded-4xl py-2 mt-4 px-4 flex items-center gap-1">
                خرید با تخفیف 
                <MoveLeft size={25} />
            </button>
          </span>
        </div>
      </div>
    </section>
  );
};

export default DiscountSection;
