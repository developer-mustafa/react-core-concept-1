import { useState, useEffect } from "react";
import { searchOpenLibraryBooks } from "../../services/openLibraryApi";
import SkeletonGrid from "../common/SkeletonGrid";
import ErrorBanner from "../common/ErrorBanner";
import ApiBookCard from "./ApiBookCard";

const QUICK_TOPICS = ["react", "javascript", "python", "islamic history", "clean code"];

// useEffect + Free External API Example (Open Library)
export default function ApiBookList({
  favoriteIds = [],
  onToggleFavorite,
  onSelectItem,
}) {
  const [inputText, setInputText] = useState("react");
  const [searchTerm, setSearchTerm] = useState("react");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadBooks = async () => {
      setLoading(true);
      setError("");

      try {
        const docs = await searchOpenLibraryBooks(searchTerm, {
          limit: 9,
          signal: controller.signal,
        });
        setBooks(docs);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch books from Open Library.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadBooks();
    return () => controller.abort();
  }, [searchTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (trimmed) {
      setSearchTerm(trimmed);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Search any book topic on Open Library..."
            className="flex-1 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition cursor-pointer"
          >
            Search API
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Try:</span>
          {QUICK_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setInputText(topic);
                setSearchTerm(topic);
              }}
              className={`px-2.5 py-1 rounded-full border transition cursor-pointer ${
                searchTerm === topic
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {loading && <SkeletonGrid count={6} heightClass="h-72" />}

      {!loading && error && (
        <ErrorBanner message={`Could not load books: ${error}`} />
      )}

      {!loading && !error && books.length === 0 && (
        <div className="p-10 text-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-sm">
          No books found for &ldquo;{searchTerm}&rdquo;.
        </div>
      )}

      {!loading && !error && books.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {books.map((doc) => (
            <ApiBookCard
              key={doc.key}
              doc={doc}
              isFavorite={favoriteIds.includes(`api-${doc.key}`)}
              onToggleFavorite={onToggleFavorite}
              onSelectItem={onSelectItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
