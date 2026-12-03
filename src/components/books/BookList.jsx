import { useState } from "react";
import booksData from "../../data/books.json";
import BookCard from "./BookCard";

// useState + Props Drilling Example:
// Manages `search` and `onlyInStock` states locally with useState,
// and forwards `favoriteIds` and `onToggleFavorite` down to each <BookCard />.
export default function BookList({
  favoriteIds = [],
  onToggleFavorite,
  onSelectItem,
  limit,
  showFilters = true,
}) {
  const [search, setSearch] = useState("");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filteredBooks = booksData.filter((book) => {
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      book.name.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);

    const matchesStock = !onlyInStock || book.inStock === true;
    return matchesSearch && matchesStock;
  });

  const visibleBooks = limit ? filteredBooks.slice(0, limit) : filteredBooks;

  return (
    <div className="space-y-6">
      {showFilters && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by book title or author..."
            className="flex-1 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 accent-indigo-600 rounded"
              />
              In Stock Only
            </label>

            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              {visibleBooks.length} books
            </span>
          </div>
        </div>
      )}

      {visibleBooks.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No books matched &ldquo;{search}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="book-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleBooks.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              isFavorite={favoriteIds.includes(`local-${book.id}`)}
              onToggleFavorite={onToggleFavorite}
              onSelectItem={onSelectItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
