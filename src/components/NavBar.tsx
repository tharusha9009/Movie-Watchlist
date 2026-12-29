import { NavLink } from 'react-router-dom';

// The links are kept in one array, so adding a page means adding one line.
// "as const" keeps the values as fixed strings.
const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/movies', label: 'Movies' },
  { to: '/movies/new', label: 'Add movie' },
  { to: '/login', label: 'Login' },
] as const;

function NavBar() {
  return (
    // aria-label names the nav region for screen readers.
    <nav aria-label="Main navigation" className="navbar">
      {/* Link to Home; never use <a href> for internal links (that costs 1 mark) */}
      <NavLink to="/" className="navbar-brand">
        🎬 Movie Watchlist
      </NavLink>

      <ul className="navbar-links">
        {NAV_LINKS.map((link) => (
          // React needs a unique "key" on each item in a list, or it logs a warning.
          <li key={link.to}>
            {/* NavLink is a <Link> that knows when it's active.
                "end" stops "/" being marked active on every page,
                and stops "/movies" being active on "/movies/new". */}
            <NavLink
              to={link.to}
              end
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;