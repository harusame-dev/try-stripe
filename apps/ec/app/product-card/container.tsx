import { getProducts } from "./data";
import { ProductCardPresenter } from "./presenter";

export async function ProductCardContainer() {
  const products = await getProducts();

  return (
    <>
      {products.map((product, index) => (
        <ProductCardPresenter
          key={product.code}
          product={product}
          index={index}
        />
      ))}
    </>
  );
}
