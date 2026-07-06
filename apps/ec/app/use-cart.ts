"use client";

import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export type CartItem = {
  code: string;
  qty: number;
};

const COOKIE_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30;

function parseCart(value: string | undefined, fallback: CartItem[]): CartItem[] {
  if (!value) return fallback;
  try {
    return JSON.parse(decodeURIComponent(value)) as CartItem[];
  } catch {
    return fallback;
  }
}

// Cookie Store API は読み書きがすべて非同期のため、同期 API を前提とする
// getItem では cookie を読まず、マウント時に呼ばれる subscribe で
// 初回ロード(cookieStore.get)と change イベントの購読を行う
const cookieStorage = {
  getItem(_key: string, initialValue: CartItem[]): CartItem[] {
    return initialValue;
  },
  setItem(key: string, value: CartItem[]): void {
    // SSR (useHydrateAtoms 経由の書き込み) では何もしない
    if (typeof cookieStore === "undefined") return;
    void cookieStore.set({
      name: key,
      value: encodeURIComponent(JSON.stringify(value)),
      expires: Date.now() + COOKIE_MAX_AGE_MS,
      path: "/",
      sameSite: "lax",
    });
  },
  removeItem(key: string): void {
    if (typeof cookieStore === "undefined") return;
    void cookieStore.delete({ name: key, path: "/" });
  },
  subscribe(
    key: string,
    callback: (value: CartItem[]) => void,
    initialValue: CartItem[],
  ): () => void {
    if (typeof cookieStore === "undefined") return () => {};

    // 初回ロードでは qty 0 の項目を捨てる(「次のアクセスで消える」の client 側)。
    // 同一セッション中の change イベントでは捨てず、画面に 0 のまま残す
    void cookieStore
      .get(key)
      .then((cookie) =>
        callback(
          parseCart(cookie?.value, initialValue).filter((item) => item.qty > 0),
        ),
      );

    const onChange = (event: CookieChangeEvent) => {
      if (event.deleted.some((cookie) => cookie.name === key)) {
        callback(initialValue);
        return;
      }
      const changed = event.changed.find((cookie) => cookie.name === key);
      if (changed) callback(parseCart(changed.value, initialValue));
    };
    cookieStore.addEventListener("change", onChange);
    return () => cookieStore.removeEventListener("change", onChange);
  },
};

export const cartAtom = atomWithStorage<CartItem[]>("cart", [], cookieStorage);

export function useCart() {
  const [items, setItems] = useAtom(cartAtom);

  const add = (code: string) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.code === code);
      if (exists) {
        return prev.map((item) =>
          item.code === code ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { code, qty: 1 }];
    });
  };

  // 0 になっても項目は消さない(画面に残す)。
  // qty 0 の項目は次回アクセス時のサーバー側パースで捨てられる
  const decrement = (code: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.code === code
          ? { ...item, qty: Math.max(0, item.qty - 1) }
          : item,
      ),
    );
  };

  const remove = (code: string) => {
    setItems((prev) => prev.filter((item) => item.code !== code));
  };

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  return { items, add, decrement, remove, totalQty };
}
