import Link from "next/link";

export function EmptyCart() {
  return (
    <section className="rise flex flex-col items-center gap-5 border border-zinc-200 bg-white px-6 py-24 text-center">
      <p className="font-mono text-xs tracking-widest text-zinc-400">
        YOUR CART IS EMPTY
      </p>
      <p className="text-sm leading-7 text-zinc-500">
        カートに商品が入っていません。
      </p>
      <Link
        href="/"
        className="text-sm text-zinc-700 underline underline-offset-4 decoration-zinc-300 transition-colors hover:text-accent hover:decoration-accent"
      >
        商品一覧へ戻る
      </Link>
    </section>
  );
}
