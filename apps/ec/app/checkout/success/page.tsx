import Link from "next/link";
import { redirect } from "next/navigation";
import { stripe } from "@/lib/stripe";
import { ClearCart } from "./clear-cart";

async function isPaidSession(sessionId: string): Promise<boolean> {
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid";
  } catch {
    // 存在しない・不正な Session ID
    return false;
  }
}

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  // URL 直叩きなど、支払いが確認できない場合はカートを消さずに戻す
  if (!sessionId || !(await isPaidSession(sessionId))) {
    redirect("/cart");
  }

  return (
    <>
      <ClearCart />

      <section className="rise pt-20 pb-14" style={{ animationDelay: "0s" }}>
        <p className="font-mono text-xs tracking-widest text-zinc-400">
          THANK YOU
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          ご注文ありがとうございます<span className="blink text-accent">_</span>
        </h1>
      </section>

      <section className="rise flex flex-col items-center gap-5 border border-zinc-200 bg-white px-6 py-24 text-center">
        <p className="font-mono text-xs tracking-widest text-zinc-400">
          PAYMENT COMPLETED
        </p>
        <p className="text-sm leading-7 text-zinc-500">
          お支払いが完了しました。
        </p>
        <Link
          href="/"
          className="text-sm text-zinc-700 underline underline-offset-4 decoration-zinc-300 transition-colors hover:text-accent hover:decoration-accent"
        >
          商品一覧へ戻る
        </Link>
      </section>
    </>
  );
}
