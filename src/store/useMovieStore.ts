import { create } from 'zustand';
import type { Movie, MovieInput } from '../types/movie';
import * as movieService from '../services/movieService';


type LoadStatus = 'idle' | 'loading' | 'success' | 'error'; // The four states of loading data. 'idle' means we haven't started yet.


interface MovieState {
  movies: Movie[];
  status: LoadStatus;
  error: string | null;
  fetchMovies: () => Promise<void>;
  addMovie: (input: MovieInput) => Promise<Movie>;
  updateMovie: (movie: Movie) => Promise<void>;
  removeMovie: (id: number) => Promise<void>;
}


export const useMovieStore = create<MovieState>()((set, get) => ({
  movies: [],
  status: 'idle',
  error: null,

  fetchMovies: async () => {
    const { status } = get();
   
    
    if (status === 'loading' || status === 'success') return;

    set({ status: 'loading', error: null });
    try {
      const movies = await movieService.getMovies();
      set({ movies, status: 'success' });
    } catch (err: unknown) {
     
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      set({ status: 'error', error: message });
    }
  },

  addMovie: async (input) => {
    const created = await movieService.createMovie(input, get().movies);
    
    set((state) => ({ movies: [...state.movies, created] }));
    return created;
  },

  updateMovie: async (movie) => {
    const updated = await movieService.updateMovie(movie);
    set((state) => ({
      movies: state.movies.map((m) => (m.id === updated.id ? updated : m)),
    }));
  },

  removeMovie: async (id) => {
    await movieService.deleteMovie(id);
    set((state) => ({ movies: state.movies.filter((m) => m.id !== id) }));
  },
}));