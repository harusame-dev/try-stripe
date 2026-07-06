import { AddToCartButton } from "../add-to-cart-button";
import { SoldOutButton } from "../sold-out-button";
import { StockLabel } from "../stock-label";
import { prints, Tee } from "./tee";

export type ProductCardProduct = {
  code: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
};

export function ProductCardPresenter({
  product,
  index,
}: {
  product: ProductCardProduct;
  index: number;
}) {
  return (
    <article
      className="rise group flex flex-col"
      style={{ animationDelay: `${0.1 + index * 0.1}s` }}
    >
      <div className="relative aspect-square overflow-hidden border-b border-zinc-100 bg-zinc-50/60 p-10">
        <span className="absolute left-3 top-3 font-mono text-[10px] text-zinc-300 transition-colors group-hover:text-accent">
          +
        </span>
        <span className="absolute bottom-3 right-3 font-mono text-[10px] text-zinc-300 transition-colors group-hover:text-accent">
          +
        </span>
        <Tee print={prints[product.code]} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-zinc-400">
          <span>{product.code}</span>
          <span>COTTON 100%</span>
        </div>
        <h2 className="text-lg font-semibold tracking-tight">{product.name}</h2>
        <p className="text-sm leading-6 text-zinc-500">{product.description}</p>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-base">
              ¥{product.price.toLocaleString("ja-JP")}
              <span className="ml-1.5 text-[11px] text-zinc-400">税込</span>
            </p>
            <StockLabel code={product.code} stock={product.quantity} />
          </div>
          {product.quantity === 0 ? (
            <SoldOutButton />
          ) : (
            <AddToCartButton code={product.code} stock={product.quantity} />
          )}
        </div>
      </div>
    </article>
  );
}
