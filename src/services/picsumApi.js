const PICSUM_BASE = "https://picsum.photos";

export async function fetchPicsumPhotos({ page = 1, limit = 9, signal } = {}) {
  const url = `${PICSUM_BASE}/v2/list?page=${page}&limit=${limit}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Picsum request failed (${response.status})`);
  }

  return response.json();
}

export function getPicsumThumbUrl(photoId, width = 600, height = 400) {
  return `${PICSUM_BASE}/id/${photoId}/${width}/${height}`;
}
