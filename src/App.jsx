import { useState, useEffect } from "react";
import { FAVORITES_STORAGE_KEY, NAV_ITEMS } from "./data/navigation";
import Layout from "./components/layout/Layout";
import DetailModal from "./components/common/DetailModal";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import ApiBooksPage from "./pages/ApiBooksPage";
import PhotosPage from "./pages/PhotosPage";
import FavoritesPage from "./pages/FavoritesPage";

const App = () => {
  const [activePage, setActivePage] = useState("home");
  const [selectedItem, setSelectedItem] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [favorites]);

  useEffect(() => {
    const current = NAV_ITEMS.find((item) => item.id === activePage);
    document.title = current ? `${current.label} | ReactLearn` : "ReactLearn";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  const handleToggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === item.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== item.id);
      }
      return [item, ...prev];
    });
  };

  const handleClearFavorites = () => setFavorites([]);
  const favoriteIds = favorites.map((item) => item.id);

  return (
    <Layout
      navItems={NAV_ITEMS}
      activePage={activePage}
      onNavigate={setActivePage}
      favoriteCount={favorites.length}
    >
      {activePage === "home" && (
        <HomePage
          name="Mustafa Rahman"
          onNavigate={setActivePage}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectItem={setSelectedItem}
        />
      )}

      {activePage === "books" && (
        <BooksPage
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectItem={setSelectedItem}
        />
      )}

      {activePage === "api-books" && (
        <ApiBooksPage
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectItem={setSelectedItem}
        />
      )}

      {activePage === "photos" && (
        <PhotosPage
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectItem={setSelectedItem}
        />
      )}

      {activePage === "favorites" && (
        <FavoritesPage
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectItem={setSelectedItem}
          onClearFavorites={handleClearFavorites}
          onNavigate={setActivePage}
        />
      )}

      {/* Single Reusable Modal for Books, API Books, Photo Cards, and Favorites */}
      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        isFavorite={selectedItem ? favoriteIds.includes(selectedItem.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />
    </Layout>
  );
};

export default App;
