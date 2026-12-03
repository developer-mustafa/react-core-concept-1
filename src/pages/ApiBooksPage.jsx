import PageHeader from "../components/common/PageHeader";
import ApiBookList from "../components/books/ApiBookList";

export default function ApiBooksPage({ favoriteIds, onToggleFavorite, onSelectItem }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <PageHeader
        badge="Topic: useEffect + Free External API"
        badgeTone="emerald"
        title="Live Books Search (Open Library API)"
        description={
          <>
            Fetches live books from{" "}
            <code className="text-indigo-600 dark:text-indigo-400">
              openlibrary.org/search.json
            </code>{" "}
            inside <code className="text-indigo-600 dark:text-indigo-400">useEffect</code>{" "}
            with loading skeletons, error handling, and request cleanup via{" "}
            <code>AbortController</code>.
          </>
        }
      />

      <ApiBookList
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onSelectItem={onSelectItem}
      />
    </section>
  );
}
