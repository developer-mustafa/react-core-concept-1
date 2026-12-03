import Hero from "../components/home/Hero";
import ConceptCards from "../components/home/ConceptCards";
import BookList from "../components/books/BookList";

export default function HomePage({
  name,
  onNavigate,
  favoriteIds,
  onToggleFavorite,
  onSelectItem,
}) {
  return (
    <div>
      <Hero name={name} onNavigate={onNavigate} />

      <ConceptCards onNavigate={onNavigate} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Featured Books
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Preview from local book data — click ♥ to test props drilling.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("books")}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
          >
            View All Books &rarr;
          </button>
        </div>

        <BookList
          limit={4}
          showFilters={false}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectItem={onSelectItem}
        />
      </section>
    </div>
  );
}
