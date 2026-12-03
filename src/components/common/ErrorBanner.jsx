export default function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div className="p-5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm">
      {message}
    </div>
  );
}
