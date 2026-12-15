import { getProducts } from "@/services/productService";

async function LengthProducts() {
  const data = await getProducts();
  return (
    <p className="mt-1 text-sm text-stone-500">
      {data.length.toLocaleString("fa-IR")} محصول موجود
    </p>
  );
}

export default LengthProducts