const OPEN_LIBRARY_BASE = "https://openlibrary.org";
const BOOK_FIELDS = "key,title,author_name,cover_i,first_publish_year,edition_count";

// Simple in-memory cache so repeated searches/topics load instantly
const searchCache = new Map();

export async function searchOpenLibraryBooks(query, { limit = 9, signal } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const cacheKey = `${normalizedQuery}:${limit}`;

  if (searchCache.has(cacheKey)) {
    return searchCache.get(cacheKey);
  }

  const url = `${OPEN_LIBRARY_BASE}/search.json?q=${encodeURIComponent(
    normalizedQuery
  )}&limit=${limit}&fields=${BOOK_FIELDS}`;

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Open Library request failed (${response.status})`);
  }

  const data = await response.json();
  const docs = data.docs || [];
  searchCache.set(cacheKey, docs);
  return docs;
}

export function getOpenLibraryCoverUrl(coverId, size = "M") {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : null;
}

export function getOpenLibraryBookUrl(key) {
  return `${OPEN_LIBRARY_BASE}${key}`;
}
