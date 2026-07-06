create table product (
    code text primary key,
    name text not null,
    description text not null,
    price integer not null check (price >= 0),
    created_at timestamptz not null default now()
);

create table stock (
    product_code text primary key references product (code) on delete cascade,
    quantity integer not null default 0 check (quantity >= 0),
    updated_at timestamptz not null default now()
);

-- public スキーマのテーブルは Supabase の Data API (PostgREST) から
-- 到達可能なため、ポリシーなしで RLS を有効化して anon キー経由の
-- 読み書きを遮断する。サーバー側の Kysely はテーブルオーナー
-- (postgres ロール) で接続するため RLS の影響を受けない
alter table product enable row level security;

alter table stock enable row level security;
