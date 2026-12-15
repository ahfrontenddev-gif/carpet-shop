import Nopr from "./Nopr";
import CartItems from "./CartItems";
import OrderSummary from "./OrderSummary";
import { getCarts } from "@/services/cartService";
import { getProduct } from "@/services/productService";
import { getAuthenticatedUser } from "@/lib/auth";

async function Main() {
  const user = await getAuthenticatedUser();
  const data = await getCarts(user.$id);

  const products = (
    await Promise.all(
      data.map(async (item) => {
        const product = await getProduct(item.productId);

        if (!product) return null;

        return {
          ...product,
          quantity: item.quantity,
          cartId: item.$id,
        };
      }),
    )
  ).filter((product) => product !== null);

  return (
    <>
      {data.length === 0 ? (
        <Nopr />
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
          <CartItems data={data} products={products} />
          <OrderSummary data={data} products={products} user={user.$id} />
        </div>
      )}
    </>
  );
}

export default Main;