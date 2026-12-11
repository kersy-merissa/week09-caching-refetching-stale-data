// DummyJSON does not really save changes, so we keep favourites
// in localStorage and treat it as our "server-side" store.
const KEY = 'mini-shop-favourites';

export function getFavouriteIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveFavourite(id, favourite) {
  const ids = getFavouriteIds().filter((savedId) => savedId !== id);
  const next = favourite ? [...ids, id] : ids;
  localStorage.setItem(KEY, JSON.stringify(next));
}