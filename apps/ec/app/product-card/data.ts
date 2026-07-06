import { db } from "@/lib/db";

export async function getProducts() {
  return await db
    .selectFrom("product")
    .innerJoin("stock", "stock.product_code", "product.code")
    .select([
      "product.code",
      "product.name",
      "product.description",
      "product.price",
      "stock.quantity",
    ])
    .orderBy("product.code")
    .execute();
}
