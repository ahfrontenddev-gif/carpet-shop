import { getProducts } from "@/services/productService";
import Products from "./Products";

async function BoxProduct({ filters }) {
  const data = await getProducts(filters);

  return (
    <>
      <Products products={data} />
    </>
  );
}

export default BoxProduct;
