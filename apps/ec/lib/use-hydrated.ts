"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

// SSR とハイドレーション初回レンダリングでは false、
// ハイドレーション完了後は true を返す
export function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
