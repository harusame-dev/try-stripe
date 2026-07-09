import { Kysely, PostgresDialect, type Generated } from "kysely";
import { Pool } from "pg";

export interface ProductTable {
  code: string;
  name: string;
  description: string;
  price: number;
  created_at: Generated<Date>;
}

export interface StockTable {
  product_code: string;
  quantity: number;
  updated_at: Generated<Date>;
}

export interface OrdersTable {
  order_id: string;
  status: "reserved" | "paid" | "expired";
  stripe_checkout_session_id: string;
  expires_at: Date;
  created_at: Date;
}

export interface OrderItemsTable {
  order_id: string;
  index: number;
  product_code: string;
  quantity: number;
  price: number;
}

export interface Database {
  product: ProductTable;
  stock: StockTable;
  orders: OrdersTable;
  order_items: OrderItemsTable;
}

function createDb() {
  return new Kysely<Database>({
    dialect: new PostgresDialect({
      pool: new Pool({ connectionString: process.env.DATABASE_URL }),
    }),
  });
}

// 開発中は HMR のたびにモジュールが再評価されるため、
// globalThis にキャッシュしてコネクションプールの増殖を防ぐ
const globalForDb = globalThis as unknown as { db?: Kysely<Database> };

export const db = globalForDb.db ?? createDb();

if (process.env.NODE_ENV !== "production") {
  globalForDb.db = db;
}
