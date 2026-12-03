import FavoriteButton from "../common/FavoriteButton";
import {
  getOpenLibraryBookUrl,
  getOpenLibraryCoverUrl,
} from "../../services/openLibraryApi";

export default function ApiBookCard({
  doc,
  isFavorite,
  onToggleFavorite,
  onSelectItem,
}) {
  const itemId = `api-${doc.key}`;
  const coverUrl = getOpenLibraryCoverUrl(doc.cover_i, "M");
  const largeCoverUrl = getOpenLibraryCoverUrl(doc.cover_i, "L");
  const author = doc.author_name?.[0] || "Unknown Author";
  const allAuthors = doc.author_name?.join(", ") || "Unknown Author";
  const bookUrl = getOpenLibraryBookUrl(doc.key);

  const itemData = {
    id: itemId,
    type: "API Book",
    title: doc.title,
    subtitle: author,
    image: coverUrl,
    largeImage: largeCoverUrl,
    url: bookUrl,
    priceLabel: doc.first_publish_year
      ? `Published ${doc.first_publish_year}`
      : "Open Library",
    details: [
      { label: "Authors", value: allAuthors },
      {
        label: "First Published",
        value: doc.first_publish_year ? String(doc.first_publish_year) : "Unknown",
      },
      {
        label: "Editions",
        value: doc.edition_count ? `${doc.edition_count} editions` : "N/A",
      },
      { label: "Open Library Key", value: doc.key },
    ],
  };

  return (
    <div className="flex flex-col justify-between bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm hover:shadow-md transition">
      <div>
        <div
          onClick={() => onSelectItem?.(itemData)}
          className="relative h-48 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden mb-3 cursor-pointer"
        >
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={doc.title}
              loading="lazy"
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <div className="text-center px-4 text-slate-400 dark:text-slate-500">
              <div className="text-3xl mb-1">📖</div>
              <p className="text-xs">No Cover Available</p>
            </div>
          )}

          {onToggleFavorite && (
            <FavoriteButton
              isFavorite={isFavorite}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(itemData);
              }}
              className="absolute top-2 right-2"
            />
          )}
        </div>

        <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2">
          {doc.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{author}</p>
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
        <span className="text-slate-500 dark:text-slate-400">
          {doc.first_publish_year ? `Year: ${doc.first_publish_year}` : "Year unknown"}
        </span>

        <div className="flex items-center gap-3">
          {onSelectItem && (
            <button
              type="button"
              onClick={() => onSelectItem(itemData)}
              className="font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
            >
              Details
            </button>
          )}
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Open Library &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
