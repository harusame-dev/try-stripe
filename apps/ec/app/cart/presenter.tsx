"use client";

import { useHydrateAtoms } from "jotai/utils";
import { cn } from "@/lib/utils";
import { prints, Tee } from "../product-card/tee";
import { cartAtom, useCart, type CartItem } from "../use-cart";
import { DecrementButton } from "./decrement-button";
import { IncrementButton } from "./increment-button";

export type CartProduct = {
  code: string;
  name: string;
  price: number;
  stock: number;
};

export function CartPresenter({
  initialItems,
  products,
}: {
  initialItems: CartItem[];
  products: CartProduct[];
}) {
  useHydrateAtoms([[cartAtom, initialItems]]);
  const { items } = useCart();

  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.code === item.code);
    if (!product) return [];
    return [{ ...product, qty: item.qty }];
  });

  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0);

  return (
    <section className="rise grid border border-zinc-200 bg-white lg:grid-cols-[1fr_320px] lg:divide-x divide-y lg:divide-y-0 divide-zinc-200">
      <ul className="divide-y divide-zinc-200 self-start">
        {lines.map((line) => (
          <li
            key={line.code}
            className={cn(
              "flex items-center gap-5 p-6 transition-opacity",
              line.qty === 0 && "opacity-50",
            )}
          >
            <div className="h-20 w-20 shrink-0 border border-zinc-100 bg-zinc-50/60 p-1.5">
              <Tee print={prints[line.code]} />
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <p className="font-mono text-[11px] tracking-wider text-zinc-400">
                {line.code}
              </p>
              <p className="font-semibold tracking-tight">{line.name}</p>
              <p className="font-mono text-sm text-zinc-500">
                ¥{line.price.toLocaleString("ja-JP")}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <DecrementButton code={line.code} name={line.name} />
              <span className="w-8 text-center font-mono text-sm">
                {line.qty}
              </span>
              <IncrementButton
                code={line.code}
                name={line.name}
                stock={line.stock}
              />
            </div>
            <p className="w-24 text-right font-mono text-base">
              ¥{(line.price * line.qty).toLocaleString("ja-JP")}
            </p>
          </li>
        ))}
      </ul>

      <aside className="flex flex-col gap-5 p-6">
        <h2 className="font-mono text-xs tracking-widest text-zinc-400">
          ORDER SUMMARY
        </h2>
        <dl className="flex flex-col gap-3 text-sm">
          <div className="flex items-baseline justify-between">
            <dt className="text-zinc-500">小計</dt>
            <dd className="font-mono">¥{total.toLocaleString("ja-JP")}</dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="text-zinc-500">配送料</dt>
            <dd className="font-mono">¥0</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-zinc-200 pt-3">
            <dt className="font-medium">合計(税込)</dt>
            <dd className="font-mono text-lg">
              ¥{total.toLocaleString("ja-JP")}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          className="h-11 w-full bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-accent"
        >
          購入手続きへ
        </button>
        <p className="font-mono text-[11px] leading-5 text-zinc-400">
          決済はまだ実装されていません。
        </p>
      </aside>
    </section>
  );
}
