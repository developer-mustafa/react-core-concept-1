import PageHeader from "../components/common/PageHeader";
import PhotoGallery from "../components/photos/PhotoGallery";

export default function PhotosPage({ favoriteIds, onToggleFavorite, onSelectItem }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <PageHeader
        badge="Topic: useEffect Pagination + Free Photo API"
        badgeTone="cyan"
        title="Live Photo Cards (Picsum API)"
        description={
          <>
            Clicking Next or Previous updates the <code>page</code> state, which triggers{" "}
            <code className="text-indigo-600 dark:text-indigo-400">
              useEffect(..., [page])
            </code>{" "}
            to fetch new photo cards from Picsum Photos.
          </>
        }
      />

      <PhotoGallery
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
        onSelectItem={onSelectItem}
      />
    </section>
  );
}
