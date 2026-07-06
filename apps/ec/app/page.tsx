import { Suspense } from "react";
import { ProductCardContainer } from "./product-card/container";
import { ProductCardSkeleton } from "./product-card/skeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <section className="rise pt-20 pb-14" style={{ animationDelay: "0s" }}>
        <p className="font-mono text-xs tracking-widest text-zinc-400">
          OFFICIAL MERCHANDISE — 2026
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Harusame.dev Tee<span className="blink text-accent">_</span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-zinc-500">
          3つのデザイン、1枚から。コットン100%のスタンダードなボディに、
          それぞれ異なるグラフィックをプリントしました。
        </p>
      </section>

      <section className="grid border border-zinc-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0 divide-y divide-zinc-200">
        <Suspense fallback={<ProductCardSkeleton />}>
          <ProductCardContainer />
        </Suspense>
      </section>
    </>
  );
}
