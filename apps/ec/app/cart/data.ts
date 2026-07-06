import { db } from "@/lib/db";

export async function getProductsByCodes(codes: string[]) {
  if (codes.length === 0) return [];
  return await db
    .selectFrom("product")
    .innerJoin("stock", "stock.product_code", "product.code")
    .where("product.code", "in", codes)
    .select([
      "product.code",
      "product.name",
      "product.price",
      "stock.quantity as stock",
    ])
    .orderBy("product.code")
    .execute();
}
