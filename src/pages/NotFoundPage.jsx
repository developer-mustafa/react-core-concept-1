import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
      <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400">
        404 &bull; Route Not Found
      </span>
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
        This URL does not match any route in <code>App.jsx</code>. Click below to return to the home page.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition"
        >
          &larr; Back to Home
        </Link>
      </div>
    </section>
  );
}
