# ReactLearn — Beginner-Friendly React (JSX + Vite + Tailwind CSS)

A clean, multi-page React project demonstrating **Props Drilling**, **`useState`**, **`useEffect`**, and **free external APIs** (no API keys needed).

## Project Structure

```text
src/
├── assets/                   # Static images & SVGs
├── components/
│   ├── common/               # Reusable UI primitives (FavoriteButton, PageHeader, SkeletonGrid, ErrorBanner)
│   ├── layout/               # App shell (Layout, Header, Footer)
│   ├── home/                 # Home page sections (Hero, ConceptCards)
│   ├── books/                # Book domain cards & lists (BookCard, BookList, ApiBookCard, ApiBookList)
│   └── photos/               # Photo gallery domain (PhotoCard, PhotoGallery)
├── data/                     # Static data & navigation config (books.json, navigation.js)
├── pages/                    # Page-level views (HomePage, BooksPage, ApiBooksPage, PhotosPage, FavoritesPage)
├── services/                 # External API clients (openLibraryApi.js, picsumApi.js)
├── utils/                    # Pure helper functions (formatters.js)
├── App.jsx                   # Top-level state & page routing
├── index.css                 # Tailwind CSS entry
└── main.jsx                  # React DOM mount
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint
# react-core-concept-1
