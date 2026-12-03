export default function FavoriteButton({ isFavorite, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm border transition cursor-pointer ${
        isFavorite
          ? "bg-rose-500 border-rose-500 text-white"
          : "bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-500"
      } ${className}`}
    >
      {isFavorite ? "♥" : "♡"}
    </button>
  );
}
