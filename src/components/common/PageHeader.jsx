export default function PageHeader({ badge, badgeTone = "indigo", title, description, actions }) {
  const toneClasses = {
    indigo: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400",
    emerald: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
    cyan: "bg-cyan-50 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-400",
    rose: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-2">
        {badge && (
          <span
            className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
              toneClasses[badgeTone] || toneClasses.indigo
            }`}
          >
            {badge}
          </span>
        )}
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{title}</h1>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {description}
          </p>
        )}
      </div>

      {actions && <div>{actions}</div>}
    </div>
  );
}
