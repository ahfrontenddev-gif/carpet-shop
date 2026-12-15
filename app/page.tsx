import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Services from "@/components/home/Services";
import Reputablebrands from "@/components/home/Reputablebrands";
import DiscountSection from "@/components/home/DiscountSection";

export default function HomePage() {
  return (
    <main className="flex flex-col gap-10">
      <Hero />
      <Reputablebrands />
      <CategorySection />
      <FeaturedProducts />
      <Services />
      <DiscountSection />
    </main> 
  );
}
