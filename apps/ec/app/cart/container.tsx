import { cookies } from "next/headers";
import type { CartItem } from "../use-cart";
import { getProductsByCodes } from "./data";
import { EmptyCart } from "./empty-cart";
import { CartPresenter } from "./presenter";

function parseCartCookie(raw: string | undefined): CartItem[] {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(decodeURIComponent(raw));
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (item): item is CartItem =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as CartItem).code === "string" &&
      typeof (item as CartItem).qty === "number" &&
      (item as CartItem).qty > 0,
  );
}

export async function CartContainer() {
  const cookieStore = await cookies();
  const initialItems = parseCartCookie(cookieStore.get("cart")?.value);

  const products = await getProductsByCodes(
    initialItems.map((item) => item.code),
  );

  if (products.length === 0) return <EmptyCart />;

  return <CartPresenter initialItems={initialItems} products={products} />;
}
