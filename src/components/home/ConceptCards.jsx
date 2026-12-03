import { Link } from "react-router-dom";

const LESSONS = [
  {
    id: "usestate",
    badge: "useState",
    icon: "⚡",
    title: "State & Filters",
    description:
      "Manage search inputs, stock checkboxes, and detail modals dynamically with React useState.",
    to: "/books",
  },
  {
    id: "useeffect",
    badge: "useEffect",
    icon: "🌐",
    title: "Free External APIs",
    description:
      "Fetch live books and photo cards with loading skeletons, error handling, and AbortController.",
    to: "/api-books",
  },
  {
    id: "props",
    badge: "Props Drilling",
    icon: "🔗",
    title: "Shared Parent Data",
    description:
      "Pass favorites and modal callbacks from App down through Pages into reusable Card components.",
    to: "/favorites",
  },
  {
    id: "router",
    badge: "React Router",
    icon: "🧭",
    title: "Client-Side Routing",
    description:
      "Navigate across pages using BrowserRouter, Routes, Route, NavLink, Link, and useLocation.",
    to: "/photos",
  },
];

export default function ConceptCards() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2.5">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          What You Will Learn
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Core React Concepts Inside This App
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Click any topic card to jump straight to its live interactive route.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {LESSONS.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-400 hover:-translate-y-0.5 hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
                  {item.badge}
                </span>
                <span className="text-lg">{item.icon}</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-5 group-hover:translate-x-0.5 transition">
              Open Route &rarr;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
