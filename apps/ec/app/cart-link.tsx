"use client";

import Link from "next/link";
import { useCart } from "./use-cart";

export function CartLink() {
  const { totalQty } = useCart();

  return (
    <Link
      href="/cart"
      className="flex items-center gap-1.5 text-sm text-zinc-700 underline underline-offset-4 decoration-zinc-300 transition-colors hover:text-accent hover:decoration-accent"
    >
      カート
      {totalQty > 0 && (
        <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 font-mono text-[10px] leading-none text-white no-underline">
          {totalQty}
        </span>
      )}
    </Link>
  );
}
