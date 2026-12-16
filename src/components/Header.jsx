import { NavLink } from "react-router-dom";
import { about } from "../data/siteContent";

const linkClass = ({ isActive }) => "nav__link" + (isActive ? " is-active" : "");

export default function Header() {
  return (
    <header className="site-header">
      <div className="w site-header__inner">
        <NavLink to="/" className="site-header__brand">
          Angela Fernanda Sanchez
        </NavLink>
        <nav aria-label="Main" className="nav">
          <NavLink to="/work" className={linkClass}>
            Work
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
          <a className="nav__link nav__link--resume" href={about.resumeHref} target="_blank" rel="noreferrer">
            Résumé <span className="nav__hint">(PDF)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
