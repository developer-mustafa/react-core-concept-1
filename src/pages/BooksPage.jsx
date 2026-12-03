import PageHeader from "../components/common/PageHeader";
import BookList from "../components/books/BookList";

// Props Drilling Path: App.jsx -> BooksPage.jsx -> BookList.jsx -> BookCard.jsx
export default function BooksPage({ favoriteIds, onToggleFavorite, onSelectItem }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <PageHeader
        badge="Topic: useState + Props Drilling"
        badgeTone="indigo"
        title="Local Bookstore Catalog"
        description={
          <>
            Search and stock-filter use local{" "}
            <code className="text-indigo-600 dark:text-indigo-400">useState</code>{" "}
            inside <code>BookList.jsx</code>, while the ♥ favorite button and Details modal use{" "}
            <code>favoriteIds</code>, <code>onToggleFavorite</code>, and{" "}
            <code>onSelectItem</code> drilled down from <code>App.jsx</code>.
          </>
        }
      />

      <BookList
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onSelectItem={onSelectItem}
      />
    </section>
  );
}
