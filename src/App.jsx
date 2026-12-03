import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { FAVORITES_STORAGE_KEY, NAV_ITEMS } from "./data/navigation";
import Layout from "./components/layout/Layout";
import DetailModal from "./components/common/DetailModal";
import HomePage from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import ApiBooksPage from "./pages/ApiBooksPage";
import PhotosPage from "./pages/PhotosPage";
import FavoritesPage from "./pages/FavoritesPage";
import NotFoundPage from "./pages/NotFoundPage";

const App = () => {
  const location = useLocation();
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

  // useEffect + React Router useLocation: update tab title & scroll to top on route change
  useEffect(() => {
    const current = NAV_ITEMS.find((item) => item.path === location.pathname);
    document.title = current ? `${current.label} | ReactLearn` : "ReactLearn";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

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
    <Layout navItems={NAV_ITEMS} favoriteCount={favorites.length}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              name="Mustafa Rahman"
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={setSelectedItem}
            />
          }
        />

        <Route
          path="/books"
          element={
            <BooksPage
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={setSelectedItem}
            />
          }
        />

        <Route
          path="/api-books"
          element={
            <ApiBooksPage
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={setSelectedItem}
            />
          }
        />

        <Route
          path="/photos"
          element={
            <PhotosPage
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={setSelectedItem}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <FavoritesPage
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={setSelectedItem}
              onClearFavorites={handleClearFavorites}
            />
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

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
