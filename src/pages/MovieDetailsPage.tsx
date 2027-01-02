import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMovieStore } from '../store/useMovieStore';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id); // URL params are strings; our ids are numbers

  const movies = useMovieStore((s) => s.movies);
  const status = useMovieStore((s) => s.status);
  const error = useMovieStore((s) => s.error);
  const fetchMovies = useMovieStore((s) => s.fetchMovies);

  // Someone may open /#/movies/3 directly (or refresh it), so this page
  // must be able to load the data too, not only the list page.
  useEffect(() => {
    void fetchMovies();
  }, [fetchMovies]);

  if (status === 'idle' || status === 'loading') return <Spinner label="Loading movie…" />;
  if (status === 'error') {
    return <ErrorMessage message={error ?? 'Could not load movie.'} onRetry={fetchMovies} />;
  }

  const movie = movies.find((m) => m.id === movieId);

  // Handles /movies/999 or /movies/abc: a friendly message, not a crash
  if (!movie) {
    return (
      <EmptyState title="Movie not found" message="It may have been deleted, or the link is wrong.">
        <Link to="/movies">Back to all movies</Link>
      </EmptyState>
    );
  }

  return (
    <article className="movie-detail">
      <Link to="/movies">← Back to movies</Link>
      <h1>{movie.title} ({movie.year})</h1>
      {movie.posterUrl && <img src={movie.posterUrl} alt={`Poster for ${movie.title}`} />}

      {/* A description list suits label/value pairs */}
      <dl>
        <dt>Director</dt><dd>{movie.director}</dd>
        <dt>Genre</dt><dd>{movie.genre}</dd>
        <dt>Runtime</dt><dd>{movie.runtime} minutes</dd>
        <dt>Rating</dt><dd>{movie.rating} out of 10</dd>
        <dt>Status</dt><dd>{movie.status}</dd>
      </dl>
      <p>{movie.description}</p>

      <div className="actions">
        <Link to="edit" className="button">Edit</Link>
        {/* The Delete button and confirmation dialog come tomorrow */}
      </div>
    </article>
  );
}

export default MovieDetailPage;