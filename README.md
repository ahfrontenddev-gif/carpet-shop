# قالی‌خانه | فروشگاه فرش ایرانی

پروژه فرانت‌اند فروشگاه فرش با Next.js، TypeScript، Tailwind CSS، Motion و Lucide React.

## نصب و اجرا

```bash
npm install
npm run dev
```

سپس آدرس `http://localhost:3000` را باز کن.

## ساختار ساده پروژه

- `app`: تمام صفحات و مسیرهای سایت
- `components`: کامپوننت‌های قابل استفاده مجدد
- `data`: داده‌های آزمایشی محصولات
- `types`: تایپ‌های TypeScript
- `lib`: توابع کمکی
- `public`: تصاویر و فونت‌ها

## مسیرها

- `/` صفحه اصلی
- `/products` محصولات
- `/products/[slug]` جزئیات محصول
- `/categories` دسته‌بندی‌ها
- `/categories/[slug]` محصولات یک دسته
- `/search` جستجو
- `/cart` سبد خرید
- `/checkout` تکمیل سفارش
- `/wishlist` علاقه‌مندی‌ها
- `/account` حساب کاربری
- `/account/profile` پروفایل
- `/account/orders` سفارش‌ها
- `/about` درباره ما
- `/contact` تماس با ما
- `/blog` مجله
- `/blog/[slug]` جزئیات مقاله

داده‌ها فعلاً آزمایشی هستند و بک‌اند و درگاه پرداخت پیاده‌سازی نشده‌اند. Playwright در این نسخه وجود ندارد.
