export function TodoSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-12 rounded bg-gray-200 dark:bg-gray-700" />
      ))}
    </div>
  );
}
