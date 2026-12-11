import { fetchJson, wait } from './client';
import { getFavouriteIds, saveFavourite } from './favouritesStore';

export const PAGE_SIZE = 12;

// Add our own "favourite" field to products that come from DummyJSON.
function withFavourite(product) {
  return { ...product, favourite: getFavouriteIds().includes(product.id) };
}

export async function fetchCategories() {
  return fetchJson('/products/categories');
}

export async function fetchProducts({ page, category }) {
  const skip = (page - 1) * PAGE_SIZE;
  const path = category
    ? `/products/category/${category}?limit=${PAGE_SIZE}&skip=${skip}`
    : `/products?limit=${PAGE_SIZE}&skip=${skip}`;
  const data = await fetchJson(path);
  return { ...data, products: data.products.map(withFavourite) };
}

export async function fetchProduct(id) {
  const product = await fetchJson(`/products/${id}`);
  return withFavourite(product);
}

// The mutation: a real network request (so it FAILS when offline),
// then we save the favourite in our local store.
export async function updateFavourite({ id, favourite }) {
  await wait(600);
  await fetchJson(`/products/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ favourite }),
  });
  saveFavourite(id, favourite);
  return { id, favourite };
}