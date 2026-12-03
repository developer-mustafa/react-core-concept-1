import { useEffect } from "react";

// Reusable Modal Component:
// - `item`: selected book or photo object (when null, modal stays hidden)
// - `onClose`: closes the modal
// - `isFavorite` & `onToggleFavorite`: lets user save/unsave directly inside modal
export default function DetailModal({
  item,
  onClose,
  isFavorite = false,
  onToggleFavorite,
}) {
  // useEffect: close modal on Escape key & prevent background scrolling while open
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const previewImage = item.largeImage || item.image;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
    >
      {/* Stop click inside the white box from closing the modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
            {item.type} Details
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Compact Two-Column Body (fits cleanly without inner scrollbar) */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Image Preview */}
          <div className="md:col-span-5 bg-slate-100 dark:bg-slate-800 h-48 md:h-auto md:min-h-[280px] flex items-center justify-center overflow-hidden p-4">
            {previewImage ? (
              <img
                src={previewImage}
                alt={item.title}
                className="max-h-44 md:max-h-72 w-full object-contain rounded-lg"
              />
            ) : (
              <div className="text-center px-4 text-slate-400 dark:text-slate-500">
                <div className="text-4xl mb-2">📚</div>
                <p className="text-xs">No Preview Image Available</p>
              </div>
            )}
          </div>

          {/* Content & Detailed Fields */}
          <div className="md:col-span-7 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {item.title}
                </h2>
                {item.subtitle && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                    {item.subtitle}
                  </p>
                )}
              </div>

              {item.details && item.details.length > 0 ? (
                <div className="grid grid-cols-2 gap-2.5">
                  {item.details.map((field) => (
                    <div
                      key={field.label}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {field.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 mt-0.5 truncate" title={String(field.value)}>
                        {field.value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                item.priceLabel && (
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Info
                    </p>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                      {item.priceLabel}
                    </p>
                  </div>
                )
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                {onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                      isFavorite
                        ? "bg-rose-500 border-rose-500 text-white"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-rose-400"
                    }`}
                  >
                    {isFavorite ? "♥ Saved" : "♡ Save"}
                  </button>
                )}

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition"
                  >
                    Open Source &rarr;
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
