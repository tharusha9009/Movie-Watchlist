import { Link, useParams } from 'react-router-dom';

function MovieDetailPage() {

  const { id } = useParams<{ id: string }>();

  return (
    <section>
      <h1>Movie details</h1>
      <p>Showing movie with id: {id}</p>
      {/* Relative link: "edit" from /movies/3 goes to /movies/3/edit */}
      <Link to="edit">Edit this movie</Link>
    </section>
  );
}

export default MovieDetailPage;