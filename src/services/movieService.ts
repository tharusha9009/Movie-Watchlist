import type { Movie, MovieInput } from '../types/movie';

// The only place the JSON path is written. BASE_URL makes it work locally and on GitHub Pages.
const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`;

// Simulated network delay so loading states are visible
const SIMULATED_DELAY_MS = 400;

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function getMovies(signal?: AbortSignal): Promise<Movie[]> {
  const res = await fetch(MOVIES_URL, { signal });
  if (!res.ok) {
    throw new Error(`Could not load movies (HTTP ${res.status})`);
  }
  return (await res.json()) as Movie[];
}

// There is no real backend, so create/update/delete simulate an API call.
export async function createMovie(input: MovieInput, current: Movie[]): Promise<Movie> {
  await delay(SIMULATED_DELAY_MS);
  const nextId = Math.max(0, ...current.map((m) => m.id)) + 1;
  return { id: nextId, ...input };
}

export async function updateMovie(movie: Movie): Promise<Movie> {
  await delay(SIMULATED_DELAY_MS);
  return movie;
}

export async function deleteMovie(id: number): Promise<number> {
  await delay(SIMULATED_DELAY_MS);
  return id;
}