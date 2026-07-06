"use client";

import { Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "../use-cart";

export function DecrementButton({
  code,
  name,
}: {
  code: string;
  name: string;
}) {
  const { items, decrement } = useCart();

  const qty = items.find((item) => item.code === code)?.qty ?? 0;
  const disabled = qty === 0;

  return (
    <button
      type="button"
      aria-label={`${name}の数量を減らす`}
      disabled={disabled}
      onClick={() => decrement(code)}
      className={cn(
        "flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition-colors",
        disabled
          ? "cursor-not-allowed text-zinc-300"
          : "hover:border-accent hover:text-accent",
      )}
    >
      <Minus className="h-3.5 w-3.5" />
    </button>
  );
}
