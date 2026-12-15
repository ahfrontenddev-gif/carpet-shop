import { getProducts, ProductFilters } from "@/services/productService";
import Products from "./Products";


type Props = {
  filters?: ProductFilters;
};

async function BoxProduct({ filters }:Props) {
  const data = await getProducts(filters);

  return (
    <>
      <Products products={data} />
    </>
  );
}

export default BoxProduct;
