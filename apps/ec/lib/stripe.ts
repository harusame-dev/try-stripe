import Stripe from "stripe";

// 開発中は HMR のたびにモジュールが再評価されるため、
// globalThis にキャッシュして keep-alive コネクションの増殖を防ぐ
const globalForStripe = globalThis as unknown as { stripe?: Stripe };

export const stripe =
  globalForStripe.stripe ?? new Stripe(process.env.STRIPE_SECRET_KEY!);

if (process.env.NODE_ENV !== "production") {
  globalForStripe.stripe = stripe;
}
