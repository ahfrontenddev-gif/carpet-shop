import Banner from "@/components/products/Banner";
import BoxProduct from "@/components/products/BoxProducts";
import Filters from "@/components/products/Filters";
import Toolbar from "@/components/products/Toolbar";
import { ProductsProvider } from "@/context/ProductsContext";

type Props = {
  searchParams: Promise<{
    category?: string | string[];
    price?: string;
    color?: string | string[];
    size?: string | string[];
  }>;
};

export default async function ProductsPage({ searchParams }: Props) {
    const params = await searchParams;
  return (
    <main className="container section-space">
      <ProductsProvider>
        <Banner />
        <Toolbar />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[240px_1fr]">
          <Filters />
          <BoxProduct filters={params} />
        </div>
      </ProductsProvider>
    </main>
  );
}
