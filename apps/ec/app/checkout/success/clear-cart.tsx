"use client";

import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { cartAtom } from "../../use-cart";

// 支払い済みが確認できたときだけ success ページからレンダーされ、
// カートの Cookie を空にする
export function ClearCart() {
  const setItems = useSetAtom(cartAtom);

  useEffect(() => {
    setItems([]);
  }, [setItems]);

  return null;
}
