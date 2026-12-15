export type Product = {
  id: number;
  name: string;
  price: number;
  img: string;
  slug: string;
  category: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "فرش دستباف کاشان",
    price: 28500000,
    img: "/images/products/farsh1.png",
    slug: "kashan-carpet",
    category: "دستباف",
    description: "فرش دستباف با طرح اصیل کاشان و کیفیت بالا",
  },
  {
    id: 2,
    name: "فرش طرح افشان",
    price: 19800000,
    img: "/images/products/farsh2.png",
    slug: "afshan-carpet",
    category: "دستباف",
    description: "فرشی زیبا با طرح افشان و رنگ‌بندی گرم",
  },
  {
    id: 3,
    name: "فرش سنتی ترنج",
    price: 32000000,
    img: "/images/products/farsh3.png",
    slug: "toranj-carpet",
    category: "دستباف",
    description: "طرح ترنج کلاسیک با نقوش ظریف و چشم‌نواز",
  },
  {
    id: 4,
    name: "فرش طرح بته‌جقه",
    price: 16500000,
    img: "/images/products/farsh4.png",
    slug: "boteh-carpet",
    category: "ماشینی",
    description: "فرشی با طرح بته‌جقه و رنگ‌های اصیل ایرانی",
  },
  {
    id: 5,
    name: "فرش کرمان",
    price: 24500000,
    img: "/images/products/kashan-1.jpg",
    slug: "kerman-carpet",
    category: "دستباف",
    description: "فرش با نقش‌های سنتی و جزئیات هنرمندانه",
  },
  {
    id: 6,
    name: "فرش لچک ترنج",
    price: 17500000,
    img: "/images/products/kashan-2.jpg",
    slug: "lachak-toranj-carpet",
    category: "ماشینی",
    description: "طراحی کلاسیک مناسب دکوراسیون ایرانی",
  },
];

export default products;