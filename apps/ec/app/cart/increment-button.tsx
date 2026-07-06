"use client";

import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "../use-cart";

export function IncrementButton({
  code,
  name,
  stock,
}: {
  code: string;
  name: string;
  stock: number;
}) {
  const { items, add } = useCart();

  const qty = items.find((item) => item.code === code)?.qty ?? 0;
  const disabled = qty >= stock;

  return (
    <button
      type="button"
      aria-label={`${name}の数量を増やす`}
      disabled={disabled}
      onClick={() => add(code)}
      className={cn(
        "flex h-8 w-8 items-center justify-center border border-zinc-200 text-zinc-600 transition-colors",
        disabled
          ? "cursor-not-allowed text-zinc-300"
          : "hover:border-accent hover:text-accent",
      )}
    >
      <Plus className="h-3.5 w-3.5" />
    </button>
  );
}
