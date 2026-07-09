import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { sql } from "kysely";
import { NextRequest } from "next/server";
import type { Stripe } from "stripe";

export async function POST(req: NextRequest) {
  const rawBody = await req.text()

  const stripeSignature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.WEBHOOK_SECRET;

  if (stripeSignature === null) {
    console.warn("[webhook] stripe-signature ヘッダーなし → 400");
    return Response.json(null, { status: 400 })
  }
  if (webhookSecret === undefined) {
    console.error("[webhook] WEBHOOK_SECRET が未設定 → 500");
    return Response.json(null, { status: 500 })
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, stripeSignature, webhookSecret)
  } catch (error) {
    // 署名検証失敗 = Stripe 以外からの不正なリクエスト
    console.warn("[webhook] 署名検証失敗 → 400", error);
    return Response.json(null, { status: 400 })
  }

  console.log(`[webhook] 受信 id=${event.id} type=${event.type}`);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const orderId = session.metadata?.order_id;
      if (!orderId) {
        // order_id を持たない Session はこのアプリの外で作られたもの。
        // 再送されても処理できるようにはならないので 200 で受領して打ち切る
        console.log(`[webhook] ${event.id}: metadata.order_id なし → 無視して 200`);
        return Response.json(null, { status: 200 });
      }

      const result = await sql`UPDATE orders SET status = 'paid' WHERE order_id = ${orderId} AND status = 'reserved'`.execute(db);
      // イベントの二重配送などでステータスが変更ずみで変更が行われなかった場合も web hook としてやるべき処理は完了しているので何もせずに 200 を返す
      console.log(
        result.numAffectedRows === BigInt(0)
          ? `[webhook] ${event.id}: order=${orderId} は reserved ではない（二重配送 or 注文なし）→ 何もしない`
          : `[webhook] ${event.id}: order=${orderId} を paid に更新`,
      );

      break;
    }
    case 'checkout.session.expired': {
      const session = event.data.object;
      const orderId = session.metadata?.order_id;
      if (!orderId) {
        console.log(`[webhook] ${event.id}: metadata.order_id なし → 無視して 200`);
        return Response.json(null, { status: 200 });
      }

      await db.transaction().execute(async tx => {
        const result = await sql`UPDATE orders SET status = 'expired' WHERE order_id = ${orderId} AND status = 'reserved'`.execute(tx);
        if (result.numAffectedRows === BigInt(0)) {
          // イベントの二重配送などでステータスが変更ずみで変更が行われなかった場合も web hook としてやるべき処理は完了しているので在庫の引き戻しはせずに 200 を返す
          console.log(`[webhook] ${event.id}: order=${orderId} は reserved ではない（二重配送 or 注文なし）→ 在庫は戻さない`);
          return
        }

        console.log(`[webhook] ${event.id}: order=${orderId} を expired に更新、在庫を戻す`);

        const orderItems = await sql<{ product_code: string, quantity: number }>`SELECT product_code, quantity FROM order_items WHERE order_id = ${orderId}`.execute(tx);

        for (const orderItem of orderItems.rows) {
          await sql`UPDATE stock SET quantity = quantity + ${orderItem.quantity} WHERE product_code = ${orderItem.product_code}`.execute(tx)
          console.log(`[webhook] ${event.id}: stock ${orderItem.product_code} +${orderItem.quantity}`);
        }
      })

      break;
    }
    default: {
      console.log(`[webhook] ${event.id}: 対象外イベント → 無視して 200`);
    }
  }

  return new Response(null, { status: 200 });
}
