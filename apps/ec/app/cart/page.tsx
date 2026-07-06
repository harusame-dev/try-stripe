import { CartContainer } from "./container";

export default function CartPage() {
  return (
    <>
      <section className="rise pt-20 pb-14" style={{ animationDelay: "0s" }}>
        <p className="font-mono text-xs tracking-widest text-zinc-400">
          YOUR CART
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          カート<span className="blink text-accent">_</span>
        </h1>
      </section>

      <CartContainer />
    </>
  );
}
