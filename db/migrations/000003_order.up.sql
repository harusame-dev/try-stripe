CREATE TABLE orders (
  order_id TEXT PRIMARY KEY,
  status TEXT NOT NULL CHECK (status IN ('reserved', 'paid', 'expired')),
  stripe_checkout_session_id TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE order_items (
  order_id TEXT,
  index INTEGER NOT NULL,
  product_code TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  price INTEGER NOT NULL CHECK (price >= 0),

  CONSTRAINT order_items_pkey PRIMARY KEY (order_id, index),
  CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES orders (order_id) ON DELETE CASCADE,
  CONSTRAINT order_items_product_code_fkey FOREIGN KEY (product_code) REFERENCES product (code)
);

-- public スキーマのテーブルは Supabase の Data API (PostgREST) から
-- 到達可能なため、ポリシーなしで RLS を有効化して anon キー経由の
-- 読み書きを遮断する（000001 の product / stock と同じ理由）
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
