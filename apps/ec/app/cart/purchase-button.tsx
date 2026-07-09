"use client";

import { useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "../use-cart";
import { purchaseAction } from "./actions";

export function PurchaseButton() {
  const { items } = useCart();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const cartItems = items
    .filter((item) => item.qty > 0)
    .map((item) => ({ productCode: item.code, amount: item.qty }));

  const disabled = isPending || cartItems.length === 0;

  const purchase = () => {
    setError(null);
    startTransition(async () => {
      try {
        const result = await purchaseAction({ cartItems });
        if (!result.ok) {
          setError(result.error);
          return;
        }
        if (result.redirectUrl) {
          window.location.assign(result.redirectUrl);
        }
      } catch {
        setError("購入手続きを開始できませんでした");
      }
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        disabled={disabled}
        onClick={purchase}
        className={cn(
          "h-11 w-full text-sm font-medium text-white transition-colors",
          disabled
            ? "cursor-not-allowed bg-zinc-300"
            : "bg-zinc-900 hover:bg-accent",
        )}
      >
        {isPending ? "処理中…" : "購入手続きへ"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
