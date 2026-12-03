import Header from "./Header";
import Footer from "./Footer";

// App Shell Layout: wraps every page with a persistent Header and Footer
export default function Layout({
  navItems,
  activePage,
  onNavigate,
  favoriteCount,
  children,
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header
        navItems={navItems}
        activePage={activePage}
        onNavigate={onNavigate}
        favoriteCount={favoriteCount}
      />

      <main className="flex-1">{children}</main>

      <Footer navItems={navItems} onNavigate={onNavigate} />
    </div>
  );
}
