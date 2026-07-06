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

export interface Database {
  product: ProductTable;
  stock: StockTable;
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
