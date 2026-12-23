export type WatchStatus = 'Want to watch' | 'Watching' | 'Watched';

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  director: string;
  rating: number; // 0–10
  runtime: number; // minutes
  posterUrl?: string;
  description: string;
  status: WatchStatus;
}

// Form data for add/edit: everything except id, which the service assigns
export type MovieInput = Omit<Movie, 'id'>;

export const GENRES = [
  'Action',
  'Animation',
  'Comedy',
  'Crime',
  'Drama',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
] as const;

export const WATCH_STATUSES: WatchStatus[] = ['Want to watch', 'Watching', 'Watched'];