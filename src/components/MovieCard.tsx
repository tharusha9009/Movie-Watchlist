import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    // <article> = a self-contained piece of content (good semantic HTML)
    <article className="movie-card">
      {movie.posterUrl && (
        // Every image needs alt text (or you lose 1 mark per image)
        <img src={movie.posterUrl} alt={`Poster for ${movie.title}`} loading="lazy" />
      )}
      <div className="movie-card-body">
        <h2 className="movie-card-title">
          {/* The whole title is the link, so keyboard users can Tab to it */}
          <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
        </h2>
        <p>
          {movie.year} · {movie.genre}
        </p>
        <p>
          {/* Say "out of 10" in words, not just "8/10", so it reads clearly */}
          Rating: {movie.rating} out of 10
        </p>
        <p className="movie-card-status">{movie.status}</p>
      </div>
    </article>
  );
}

export default MovieCard;