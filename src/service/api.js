const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

import catalog from "./catalog.json";

const fallbackMovies = catalog.slice(1).concat(catalog[0]);

export function buildImageUrl(path) {
  const local = catalog.find((movie) => movie.poster_path === path);
  if (local) return "/" + local.id + ".jpg";
  return path ? "https://image.tmdb.org/t/p/w500" + path : null;
}
const fetchJson = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(5500) });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

export const getPopularMovies = async () => {
  if (!API_KEY) {
    return fallbackMovies;
  }

  try {
    const data = await fetchJson(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
    );
    return data.results?.length ? data.results : fallbackMovies;
  } catch {
    return fallbackMovies;
  }
};

export const searchMovies = async (query) => {
  const trimmedQuery = query.trim();

  if (!API_KEY) {
    if (!trimmedQuery) {
      return fallbackMovies;
    }

    return fallbackMovies.filter((movie) =>
      movie.title.toLowerCase().includes(trimmedQuery.toLowerCase()),
    );
  }

  if (!trimmedQuery) {
    return getPopularMovies();
  }

  try {
    const data = await fetchJson(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(trimmedQuery)}&language=en-US&page=1`,
    );
    return data.results?.length ? data.results : [];
  } catch {
    return fallbackMovies.filter((movie) =>
      movie.title.toLowerCase().includes(trimmedQuery.toLowerCase()),
    );
  }
};
