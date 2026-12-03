export default function SkeletonGrid({ count = 6, heightClass = "h-64" }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`${heightClass} rounded-xl bg-slate-200/70 dark:bg-slate-800/70 animate-pulse`}
        />
      ))}
    </div>
  );
}
