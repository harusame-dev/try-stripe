export function SoldOutButton() {
  return (
    <button
      type="button"
      disabled
      className="h-11 w-full cursor-not-allowed bg-zinc-200 text-sm font-medium text-zinc-400"
    >
      在庫切れ
    </button>
  );
}
