import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';
import { GENRES, WATCH_STATUSES } from '../types/movie';
import MovieCard from '../components/MovieCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

function MovieListPage() {
  // GLOBAL state (Zustand). Each line selects one piece, so this page
  // only re-renders when that piece changes.
  const movies = useMovieStore((s) => s.movies);
  const status = useMovieStore((s) => s.status);
  const error = useMovieStore((s) => s.error);
  const fetchMovies = useMovieStore((s) => s.fetchMovies);

  // LOCAL state (useState). The search and filter values only matter on this
  // page, so they don't belong in the global store.
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [watchStatus, setWatchStatus] = useState('All');

  // Load the movies when the page first appears.
  // [fetchMovies] is the dependency list; the function never changes,
  // so this runs once.
  useEffect(() => {
    void fetchMovies(); // "void" says: we're deliberately not awaiting it
  }, [fetchMovies]);

  // useMemo only re-filters when movies or a filter value changes.
  const filteredMovies = useMemo(() => {
    const term = search.trim().toLowerCase();
    return movies.filter((m) => {
      const matchesSearch = m.title.toLowerCase().includes(term);
      const matchesGenre = genre === 'All' || m.genre === genre;
      const matchesStatus = watchStatus === 'All' || m.status === watchStatus;
      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [movies, search, genre, watchStatus]);

  // ---- 1. Loading state ----
  if (status === 'idle' || status === 'loading') {
    return <Spinner label="Loading movies…" />;
  }

  // ---- 2. Error state ----
  if (status === 'error') {
    // "?? fallback" uses the fallback text only if error is null
    return <ErrorMessage message={error ?? 'Could not load movies.'} onRetry={fetchMovies} />;
  }

  return (
    <section>
      <div className="page-header">
        <h1>My movies</h1>
        <Link to="/movies/new" className="button">Add movie</Link>
      </div>

      {/* Filters. Every input has a <label htmlFor> matching its id.
          These are CONTROLLED inputs: value comes from state,
          and onChange updates that state. */}
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="search">Search by title</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="genre">Genre</label>
          <select id="genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option value="All">All genres</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="watch-status">Status</label>
          <select
            id="watch-status"
            value={watchStatus}
            onChange={(e) => setWatchStatus(e.target.value)}
          >
            <option value="All">All</option>
            {WATCH_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </form>

      {/* ---- 3. Empty state / 4. Success state ---- */}
      {filteredMovies.length === 0 ? (
        <EmptyState title="No movies found" message="Try a different search or filter." />
      ) : (
        <>
          {/* aria-live: screen readers hear the new count when filters change */}
          <p aria-live="polite">Showing {filteredMovies.length} of {movies.length} movies</p>
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default MovieListPage;