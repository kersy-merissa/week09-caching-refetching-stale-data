// One small helper for every request to DummyJSON.
export const API_URL = 'https://dummyjson.com';

export async function fetchJson(path, options) {
  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

// Small delay so we can SEE loading and optimistic states.
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));