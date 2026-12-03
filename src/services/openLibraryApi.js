const OPEN_LIBRARY_BASE = "https://openlibrary.org";

export async function searchOpenLibraryBooks(query, { limit = 12, signal } = {}) {
  const url = `${OPEN_LIBRARY_BASE}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Open Library request failed (${response.status})`);
  }

  const data = await response.json();
  return data.docs || [];
}

export function getOpenLibraryCoverUrl(coverId, size = "M") {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : null;
}

export function getOpenLibraryBookUrl(key) {
  return `${OPEN_LIBRARY_BASE}${key}`;
}
