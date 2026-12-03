import FavoriteButton from "../common/FavoriteButton";
import { getPicsumThumbUrl } from "../../services/picsumApi";

export default function PhotoCard({
  photo,
  isFavorite,
  onToggleFavorite,
  onSelectItem,
}) {
  const itemId = `photo-${photo.id}`;
  const thumbUrl = getPicsumThumbUrl(photo.id, 600, 400);
  const largeUrl = getPicsumThumbUrl(photo.id, 1000, 700);

  const itemData = {
    id: itemId,
    type: "Photo Card",
    title: `Photo #${photo.id}`,
    subtitle: `Captured by ${photo.author}`,
    image: thumbUrl,
    largeImage: largeUrl,
    url: photo.url,
    priceLabel: `${photo.width} x ${photo.height}px`,
    details: [
      { label: "Photographer", value: photo.author },
      { label: "Photo ID", value: `#${photo.id}` },
      { label: "Resolution", value: `${photo.width} × ${photo.height} px` },
      { label: "Download URL", value: "Available via Open Source" },
    ],
  };

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition">
      <div
        onClick={() => onSelectItem?.(itemData)}
        className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden cursor-pointer"
      >
        <img
          src={thumbUrl}
          alt={`Captured by ${photo.author}`}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
        />

        {onToggleFavorite && (
          <FavoriteButton
            isFavorite={isFavorite}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(itemData);
            }}
            className="absolute top-2.5 right-2.5"
          />
        )}
      </div>

      <div className="p-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
            {photo.author}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {photo.width} &times; {photo.height}px
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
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
            href={photo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Source &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
