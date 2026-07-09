"use client";

import { Provider } from "jotai";

// jotai のデフォルトストアはモジュールグローバルのため、SSR では
// 全リクエストで共有されてしまい useHydrateAtoms が最初の 1 回しか
// 効かない。Provider を挟むことでリクエスト(レンダーツリー)ごとに
// 独立したストアを持たせる
export function JotaiProvider({ children }: { children: React.ReactNode }) {
  return <Provider>{children}</Provider>;
}
