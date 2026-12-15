import InformationProduct from "@/components/products/InformationProduct";
import { getProduct } from "@/services/productService";

export default async function ProductDetailsPage(props) {
  const { productId } = await props.params;

  const data = await getProduct(productId);

  return (
    <main className="container section-space">
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-2 p-20 shadow-xl rounded-4xl bg-white">
        <InformationProduct data={data} />
      </section>
    </main>
  );
}
