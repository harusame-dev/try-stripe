"use client";

import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";
import { useCart } from "./use-cart";

export function StockLabel({ code, stock }: { code: string; stock: number }) {
  const hydrated = useHydrated();
  const { items } = useCart();

  if (stock === 0) {
    return (
      <p className="font-mono text-[11px] tracking-wider text-zinc-400">
        SOLD OUT
      </p>
    );
  }

  // カートの中身はクライアントでしか確定しないため、
  // ハイドレーション完了までは在庫数を表示しない
  if (!hydrated) return null;

  const inCart = items.find((item) => item.code === code)?.qty ?? 0;
  const available = Math.max(0, stock - inCart);

  return (
    <p
      className={cn(
        "font-mono text-[11px] tracking-wider",
        available === 0
          ? "text-zinc-400"
          : available <= 5
            ? "text-accent"
            : "text-zinc-500",
      )}
    >
      {available <= 5 ? `残り ${available} 点` : `在庫 ${available} 点`}
    </p>
  );
}
