import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section>
      {/* One <h1> per page: Lighthouse checks heading order */}
      <h1>Welcome to Movie Watchlist</h1>
      <p>Keep track of the movies you want to watch and the ones you've seen.</p>
      <Link to="/movies" className="button">Browse movies</Link>
    </section>
  );
}

export default HomePage;