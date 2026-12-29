import { Link } from 'react-router-dom';

// Shown for any URL that no route matches (the "*" route).
function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>Sorry, that page doesn't exist.</p>
      {/* Give users a way out, so there are no dead ends */}
      <Link to="/">Go back home</Link>
    </section>
  );
}

export default NotFoundPage;