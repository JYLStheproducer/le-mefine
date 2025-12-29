export function SkeletonCard() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-card border border-border animate-pulse">
      <div className="flex gap-4">
        <div className="w-20 h-20 rounded-2xl bg-muted shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-5 bg-muted rounded-lg w-3/4" />
          <div className="h-4 bg-muted rounded-lg w-1/2" />
          <div className="h-4 bg-muted rounded-lg w-1/3" />
          <div className="h-6 bg-muted rounded-full w-20" />
        </div>
      </div>
      <div className="mt-4 h-12 bg-muted rounded-2xl" />
    </div>
  );
}
