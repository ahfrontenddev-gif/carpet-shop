
import InformationProduct from "@/components/products/InformationProduct";
import { getProduct } from "@/services/productService";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductDetailsPage({ params }: Props) {
  const { productId } = await params;

  const data = await getProduct(productId);

  if (!data) notFound();

  return (
    <main className="container section-space">
      <section className="grid grid-cols-1 gap-10 rounded-4xl bg-white p-20 shadow-xl lg:grid-cols-2">
        <InformationProduct data={data} />
      </section>
    </main>
  );
}
