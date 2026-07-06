function SkeletonCard() {
  return (
    <div className="flex animate-pulse flex-col">
      <div className="aspect-square border-b border-zinc-100 bg-zinc-50/60 p-10">
        <div className="h-full w-full bg-zinc-100" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 bg-zinc-100" />
          <div className="h-3 w-20 bg-zinc-100" />
        </div>
        <div className="h-5 w-32 bg-zinc-100" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-full bg-zinc-100" />
          <div className="h-3 w-2/3 bg-zinc-100" />
        </div>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <div className="flex items-baseline justify-between">
            <div className="h-4 w-20 bg-zinc-100" />
            <div className="h-3 w-16 bg-zinc-100" />
          </div>
          <div className="h-11 w-full bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}
