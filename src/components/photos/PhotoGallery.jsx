import { useState, useEffect } from "react";
import { fetchPicsumPhotos } from "../../services/picsumApi";
import SkeletonGrid from "../common/SkeletonGrid";
import ErrorBanner from "../common/ErrorBanner";
import PhotoCard from "./PhotoCard";

// useEffect Pagination + Free External API Example (Picsum Photos)
export default function PhotoGallery({
  favoriteIds = [],
  onToggleFavorite,
  onSelectItem,
}) {
  const [page, setPage] = useState(1);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadPhotos = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchPicsumPhotos({
          page,
          limit: 9,
          signal: controller.signal,
        });
        setPhotos(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load photos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadPhotos();
    return () => controller.abort();
  }, [page]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Showing page <span className="font-bold text-indigo-600 dark:text-indigo-400">{page}</span> from{" "}
          <code className="text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
            picsum.photos/v2/list
          </code>
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page === 1 || loading}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            className="px-3.5 py-1.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
          >
            &larr; Previous
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => setPage((prev) => prev + 1)}
            className="px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 transition cursor-pointer"
          >
            Next &rarr;
          </button>
        </div>
      </div>

      {loading && <SkeletonGrid count={6} heightClass="h-64" />}

      {!loading && error && (
        <ErrorBanner message={`Could not load photos: ${error}`} />
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              isFavorite={favoriteIds.includes(`photo-${photo.id}`)}
              onToggleFavorite={onToggleFavorite}
              onSelectItem={onSelectItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
