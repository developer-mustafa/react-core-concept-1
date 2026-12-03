import { Link } from "react-router-dom";
import Hero from "../components/home/Hero";
import ConceptCards from "../components/home/ConceptCards";
import BookList from "../components/books/BookList";

export default function HomePage({
  name,
  favoriteIds,
  onToggleFavorite,
  onSelectItem,
}) {
  return (
    <div>
      {/* 1. Hero Section */}
      <Hero name={name} />

      {/* 2. Core Concepts Section */}
      <ConceptCards />

      {/* 3. Featured Local Books Section */}
      <section className="bg-white dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                useState + Props Drilling
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Featured Books
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Click any card for details modal, or click ♡ to save to Favorites.
              </p>
            </div>

            <Link
              to="/books"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition"
            >
              View All Books &rarr;
            </Link>
          </div>

          <BookList
            limit={4}
            showFilters={false}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
            onSelectItem={onSelectItem}
          />
        </div>
      </section>

      {/* 4. Explore Free External APIs Callout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-lg flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15">
                Open Library API
              </span>
              <h3 className="text-2xl font-bold">Search Millions of Live Books</h3>
              <p className="text-sm text-indigo-100 leading-relaxed">
                Practice <code>useEffect</code>, field filtering, in-memory caching, and abort cleanup with real book search results.
              </p>
            </div>
            <div>
              <Link
                to="/api-books"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white text-indigo-700 hover:bg-indigo-50 transition"
              >
                Open API Books &rarr;
              </Link>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-400">
                Picsum Photos API
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Explore Paginated Photo Cards
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Practice <code>useEffect</code> dependency arrays with Next/Previous pagination, lazy images, and a clean detail modal.
              </p>
            </div>
            <div>
              <Link
                to="/photos"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 transition"
              >
                Open Photo Cards &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
