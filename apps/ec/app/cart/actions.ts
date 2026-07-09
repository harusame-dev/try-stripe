'use server'

import { db } from '@/lib/db';
import { stripe } from '@/lib/stripe'

type CartItem = {
  productCode: string,
  amount: number,
}
type PurchaseParams = {
  cartItems: CartItem[],
}

class OutOfStockError extends Error {
  constructor(public readonly productCode: string) {
    super(`在庫不足: ${productCode}`)
  }
}

export async function purchaseAction(params: PurchaseParams) {
  if (params.cartItems.length === 0) {
    return { ok: false as const, error: 'カートが空です' }
  }
  if (params.cartItems.some(({ amount }) => !Number.isInteger(amount) || amount <= 0)) {
    return { ok: false as const, error: '購入数が不正です' }
  }

  const orderId = crypto.randomUUID();

  const products = await db
    .selectFrom('product')
    .where("code", "in", params.cartItems.map(({ productCode }) => productCode))
    .select(['code', 'name', 'price'])
    .orderBy("code")
    .execute();

  // 存在しない商品コードや重複エントリが混ざっていればここで一致しなくなる
  if (products.length !== params.cartItems.length) {
    return { ok: false as const, error: 'カートの内容が不正です' }
  }

  const cartItemMap = new Map(params.cartItems.map((cartItem) => [cartItem.productCode, cartItem]));
  const currentDate = Date.now()
  const expiresAt = Math.floor(currentDate / 1000) + 30 * 60;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    shipping_address_collection: {
      allowed_countries: ["JP"],
    },
    line_items: products.map((product) => {
      const cartItem = cartItemMap.get(product.code);

      if (!cartItem) {
        throw new Error(`カートに存在しない商品です: ${product.code}`)
      }
      return {
        price_data: {
          currency: "jpy",
          unit_amount: product.price,
          product_data: {
            name: product.name,
          }
        },
        quantity: cartItem.amount,
      }
    }),
    metadata: {
      order_id: orderId
    },
    // {CHECKOUT_SESSION_ID} は Stripe がリダイレクト時に実際の Session ID に置換する
    success_url: `${process.env.HOST}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.HOST}/cart`,
    expires_at: expiresAt,
  });

  // 失敗時はすべて巻き戻り、作成済みの Checkout Session だけが未使用のまま
  // 残るが、誰にも URL を渡していないので期限切れで無害に消える
  try {
    await db.transaction().execute(async (tx) => {
      await tx
        .insertInto("orders")
        .values({
          order_id: orderId,
          status: "reserved",
          stripe_checkout_session_id: session.id,
          expires_at: new Date(expiresAt * 1000),
          created_at: new Date(currentDate),
        })
        .execute();

      // 常に同じ順序で減算してデッドロックを避ける
      const sortedCartItems = params.cartItems.toSorted(
        (a, b) => a.productCode.localeCompare(b.productCode)
      );

      for (const cartItem of sortedCartItems) {
        const result = await tx
          .updateTable("stock")
          .set((eb) => ({ quantity: eb("quantity", "-", cartItem.amount) }))
          .where("product_code", "=", cartItem.productCode)
          .where("quantity", ">=", cartItem.amount)
          .executeTakeFirst();

        // WHERE quantity >= amount に掛からなかった = 在庫不足
        if (result.numUpdatedRows === BigInt(0)) {
          throw new OutOfStockError(cartItem.productCode)
        }
      }

      await tx
        .insertInto("order_items")
        .values(products.map((product, index) => ({
          order_id: orderId,
          index,
          product_code: product.code,
          quantity: cartItemMap.get(product.code)!.amount,
          price: product.price,
        })))
        .execute();
    })
  } catch (error) {
    if (error instanceof OutOfStockError) {
      return { ok: false as const, error: `在庫が不足しています: ${error.productCode}` }
    }
    throw error
  }

  return { ok: true as const, redirectUrl: session.url }
}
