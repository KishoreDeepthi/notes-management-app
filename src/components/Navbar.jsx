import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span aria-hidden="true">📝</span> Notes Manager
        </Link>
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            All Notes
          </NavLink>
          <NavLink to="/new" className="btn btn-primary btn-small">
            + New Note
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
