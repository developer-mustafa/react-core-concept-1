import FavoriteButton from "../common/FavoriteButton";
import { formatCurrency } from "../../utils/formatters";

// Props Drilling Example:
// App.jsx -> Page -> BookList.jsx -> BookCard.jsx
export default function BookCard({
  id,
  name,
  author,
  imgUrl,
  rating,
  reviewCount,
  price,
  originalPrice,
  discount,
  currency,
  inStock,
  productUrl,
  isFavorite = false,
  onToggleFavorite,
}) {
  const formattedPrice = formatCurrency(price, currency);

  const handleFavoriteClick = () => {
    if (!onToggleFavorite) return;
    onToggleFavorite({
      id: `local-${id}`,
      type: "Book",
      title: name,
      subtitle: author,
      image: imgUrl,
      url: productUrl,
      priceLabel: formattedPrice,
    });
  };

  return (
    <div className="book flex flex-col justify-between bg-white dark:bg-slate-900 min-h-[370px] rounded-xl border border-slate-200 dark:border-slate-800 p-4 w-[280px] text-slate-800 dark:text-slate-100 shadow-sm hover:shadow-md transition">
      <div>
        <div className="relative mb-3 rounded-lg bg-slate-100 dark:bg-slate-800 h-44 flex items-center justify-center overflow-hidden">
          {imgUrl ? (
            <img
              src={imgUrl}
              alt={name}
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <div className="text-center px-3 text-slate-400 dark:text-slate-500">
              <div className="text-3xl mb-1">📚</div>
              <p className="text-xs font-medium line-clamp-2">{name}</p>
            </div>
          )}

          {onToggleFavorite && (
            <FavoriteButton
              isFavorite={isFavorite}
              onClick={handleFavoriteClick}
              className="absolute top-2 right-2"
            />
          )}
        </div>

        <h2 className="text-base font-bold line-clamp-2 leading-snug">{name}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{author}</p>

        {rating !== null && (
          <p className="text-sm text-amber-500 mt-1">
            ⭐ {rating}/5 ({reviewCount} reviews)
          </p>
        )}
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            {formattedPrice}
          </p>

          {discount > 0 && (
            <>
              <del className="text-xs text-slate-400">{originalPrice}</del>
              <span className="text-xs px-1.5 py-0.5 rounded bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 font-semibold">
                {discount}% OFF
              </span>
            </>
          )}
        </div>

        <p
          className={`text-xs font-medium mt-1.5 ${
            inStock === null
              ? "text-slate-400"
              : inStock
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-500"
          }`}
        >
          {inStock === null
            ? "Availability unknown"
            : inStock
              ? "In Stock"
              : "Out of Stock"}
        </p>

        {productUrl ? (
          <a
            href={productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold py-2 rounded-lg mt-3 transition"
          >
            View Book
          </a>
        ) : (
          <span className="block text-center bg-slate-100 dark:bg-slate-800 text-slate-400 text-sm font-medium py-2 rounded-lg mt-3">
            No External Link
          </span>
        )}
      </div>
    </div>
  );
}
