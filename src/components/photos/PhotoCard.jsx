import FavoriteButton from "../common/FavoriteButton";
import { getPicsumThumbUrl } from "../../services/picsumApi";

export default function PhotoCard({ photo, isFavorite, onToggleFavorite }) {
  const itemId = `photo-${photo.id}`;
  const thumbUrl = getPicsumThumbUrl(photo.id);

  const handleFavoriteClick = () => {
    if (!onToggleFavorite) return;
    onToggleFavorite({
      id: itemId,
      type: "Photo Card",
      title: `Photo #${photo.id}`,
      subtitle: `By ${photo.author}`,
      image: thumbUrl,
      url: photo.url,
      priceLabel: `${photo.width} x ${photo.height}`,
    });
  };

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="relative h-48 bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={thumbUrl}
          alt={`Captured by ${photo.author}`}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          loading="lazy"
        />

        {onToggleFavorite && (
          <FavoriteButton
            isFavorite={isFavorite}
            onClick={handleFavoriteClick}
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

        <a
          href={photo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Source &rarr;
        </a>
      </div>
    </div>
  );
}
