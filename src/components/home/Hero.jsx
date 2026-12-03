import { useState } from "react";

// Props received via HomePage from App.jsx:
// - name: developer/site owner name
// - onNavigate: callback to jump to another page
export default function Hero({ name, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const email = "mustafa@example.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white dark:bg-slate-950 py-16 sm:py-24 transition-colors duration-300"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800/70">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Beginner-Friendly React Playground
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Learn React with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">
                {name}
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-300">
              Props Drilling &bull; useState &bull; useEffect &bull; Free External APIs
            </p>
            <p className="max-w-2xl mx-auto lg:mx-0 text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Explore real-world interactive components: filter a local bookstore with{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-sm">
                useState
              </code>
              , fetch live books and photo cards with{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-sm">
                useEffect
              </code>
              , and share favorites across pages using props drilling.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("books")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition cursor-pointer"
              >
                Explore Local Books
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("api-books")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
              >
                Try Live Books API
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900 dark:bg-slate-900/90 border border-slate-800 shadow-2xl overflow-hidden text-left">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/80">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <span className="text-xs font-mono text-slate-400">react-topics.config.js</span>
              </div>

              <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-slate-300 space-y-1.5">
                <p>
                  <span className="text-indigo-400">const</span>{" "}
                  <span className="text-cyan-300">curriculum</span> = {"{"}
                </p>
                <p className="pl-4">
                  author: <span className="text-emerald-400">&apos;{name}&apos;</span>,
                </p>
                <p className="pl-4">
                  state: <span className="text-emerald-400">&apos;useState for filters &amp; UI&apos;</span>,
                </p>
                <p className="pl-4">
                  effects: <span className="text-emerald-400">&apos;useEffect for free APIs&apos;</span>,
                </p>
                <p className="pl-4">
                  apis: [<span className="text-amber-300">&apos;OpenLibrary&apos;</span>,{" "}
                  <span className="text-amber-300">&apos;Picsum Photos&apos;</span>],
                </p>
                <p className="pl-4">
                  propsDrilling: <span className="text-indigo-400">true</span>
                </p>
                <p>{"};"}</p>
              </div>

              <div className="px-6 py-3.5 bg-slate-800/50 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 truncate">{email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-200 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
