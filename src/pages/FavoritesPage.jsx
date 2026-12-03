import PageHeader from "../components/common/PageHeader";

export default function FavoritesPage({
  favorites,
  onToggleFavorite,
  onSelectItem,
  onClearFavorites,
  onNavigate,
}) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <PageHeader
        badge="Topic: Lifted State + Props Drilling + localStorage"
        badgeTone="rose"
        title={`Saved Favorites (${favorites.length})`}
        description={
          <>
            Items you save from Local Books, API Books, or Photo Cards appear here and persist in{" "}
            <code>localStorage</code>.
          </>
        }
        actions={
          favorites.length > 0 && (
            <button
              type="button"
              onClick={onClearFavorites}
              className="px-4 py-2 rounded-lg text-sm font-semibold border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer"
            >
              Clear All
            </button>
          )
        }
      />

      {favorites.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No saved items yet. Click the ♡ button on any book or photo card!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("books")}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
            >
              Browse Books
            </button>
            <button
              type="button"
              onClick={() => onNavigate("photos")}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              Browse Photo Cards
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm"
            >
              <div>
                <div
                  onClick={() => onSelectItem?.(item)}
                  className="relative h-44 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl">📚</span>
                  )}
                  <span className="absolute top-2.5 left-2.5 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-900/75 text-white">
                    {item.type}
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {item.subtitle}
                  </p>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-2">
                    {item.priceLabel}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  {onSelectItem && (
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                    >
                      Details
                    </button>
                  )}

                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      Open Source &rarr;
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">Local item</span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(item)}
                  className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
