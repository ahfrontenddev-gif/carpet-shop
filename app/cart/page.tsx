import Header from "@/components/cart/Header";
import Main from "@/components/cart/Main";

export default async function CartPage() {

  return (
    <main dir="rtl" className="min-h-screen bg-(--color-cream) py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Header />
        <Main />
      </div>
    </main>
  );
}
