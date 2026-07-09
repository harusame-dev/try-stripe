"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";
import { useCart } from "./use-cart";
import styles from "./add-to-cart-button.module.css";

const FEEDBACK_DURATION_MS = 1600;

export function AddToCartButton({
  code,
  stock,
}: {
  code: string;
  stock: number;
}) {
  const hydrated = useHydrated();
  const { items, add } = useCart();
  const [addCount, setAddCount] = useState(0);
  const timerRef = useRef<number | null>(null);

  const inCart = items.find((item) => item.code === code)?.qty ?? 0;
  // カートの中身はクライアントでしか確定しないため、
  // ハイドレーション完了まではデフォルトの「購入する」状態で表示する
  const reachedLimit = hydrated && inCart >= stock;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (reachedLimit) return;
    add(code);
    setAddCount((count) => count + 1);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => setAddCount(0),
      FEEDBACK_DURATION_MS,
    );
  };

  const added = addCount > 0;
  const limitVisible = reachedLimit && !added;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={limitVisible}
        className={cn(
          "h-11 w-full bg-zinc-900 text-sm font-medium text-white transition-colors duration-300 hover:bg-accent",
          added && "bg-accent",
          limitVisible &&
            "cursor-not-allowed bg-zinc-200 text-zinc-400 hover:bg-zinc-200",
        )}
      >
        {limitVisible ? (
          "在庫数の上限です"
        ) : added ? (
          <span
            key={addCount}
            className={cn(styles.popUp, "inline-flex items-center gap-2")}
          >
            <Check
              className="h-3.5 w-3.5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
            カート（{inCart}）
          </span>
        ) : (
          <span key="idle" className={cn(styles.popDown, "inline-block")}>
            購入する
          </span>
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {added ? `カートに追加しました（カート内 ${inCart}点）` : ""}
      </span>
    </>
  );
}
