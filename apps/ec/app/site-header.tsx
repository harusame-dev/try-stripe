import Link from "next/link";
import { CartLink } from "./cart-link";

export function SiteHeader() {
  return (
    <header className="relative border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <Link href="/" className="text-sm font-semibold tracking-[0.18em]">
          HARUSAME.DEV
          <span className="ml-2 font-mono text-[11px] font-normal tracking-normal text-zinc-400">
            /store
          </span>
        </Link>
        <CartLink />
      </div>
    </header>
  );
}
