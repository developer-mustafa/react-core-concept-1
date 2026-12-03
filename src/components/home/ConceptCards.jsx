const LESSONS = [
  {
    id: "books",
    badge: "useState",
    title: "Interactive State & Filters",
    description:
      "Manage search inputs, checkboxes, and UI toggles dynamically with React useState.",
    targetPage: "books",
  },
  {
    id: "api-books",
    badge: "useEffect",
    title: "Free External APIs",
    description:
      "Fetch live books from Open Library and photo cards from Picsum with loading & error handling.",
    targetPage: "api-books",
  },
  {
    id: "favorites",
    badge: "Props Drilling",
    title: "Shared Parent-to-Child Data",
    description:
      "Pass favorites state & toggle functions from App down through Pages to Book and Photo cards.",
    targetPage: "favorites",
  },
];

export default function ConceptCards({ onNavigate }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Core React Concepts Inside This App
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Click any card below to jump straight to its live interactive example.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {LESSONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.targetPage)}
            className="text-left p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-400 hover:shadow-md transition cursor-pointer"
          >
            <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              {item.badge}
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-3">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              {item.description}
            </p>
            <span className="inline-block text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-4">
              Open Example &rarr;
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
