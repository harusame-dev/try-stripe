insert into product (code, name, description, price)
values
    ('HRSM-001', 'Pixel Rain Tee', '「春雨」をピクセルで再解釈したグラフィック。降りつづける雨粒をフロントに配置。', 4200),
    ('HRSM-002', 'Prompt Tee', '小さなターミナルウィンドウを胸にワンポイントで。開発者の日常をそのまま着る一枚。', 4500),
    ('HRSM-003', '春雨 Tee', '「春」と「雨」を対角に散らしたタイポグラフィ。余白で魅せる、和とデジタルの交差点。', 4800);

insert into stock (product_code, quantity)
values
    ('HRSM-001', 12),
    ('HRSM-002', 3),
    ('HRSM-003', 0);
