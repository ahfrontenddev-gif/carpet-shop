import Image from "next/image";

const data = [
  { logo: "/images/logo/logo1.png", title: "فرش مشهد" },
  { logo: "/images/logo/logo2.png", title: "فرش تبریز" },
  { logo: "/images/logo/logo3.png", title: "فرش دستباف" },
  { logo: "/images/logo/logo4.png", title: "فرش اصفهان" },
  { logo: "/images/logo/logo5.png", title: "فرش کرمان" },
];

const Reputablebrands = () => {
  return (
    <section className="">
      <div className="container bg-(--color-beige) p-3 rounded-4xl">
        <div className="w-full flex items-center justify-between">
          <span>
            <h6>برند های معتبر</h6>
            <p>همکاری با بهترین برند های ایران</p>
          </span>
          {data.map((item) => (
            <div key={item.logo}>
            <span className="h-12 w-0.5 bg-(--color-text-muted)"></span>
              <span className="flex items-center gap-1.5">
                <Image src={item.logo} alt="logo" width={50} height={50} />
                <h6>{item.title}</h6>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reputablebrands;
