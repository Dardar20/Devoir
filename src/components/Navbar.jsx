import { NavLink } from "react-router-dom";

const styleLien = ({ isActive }) =>
  isActive ? "nav-link text-warning fw-semibold" : "nav-link";

export default function Navbar({ nbFavoris }) {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand fw-bold">
          <span className="text-warning">C</span>INÉ+
        </span>
        <div className="navbar-nav">
          <NavLink to="/" className={styleLien}>Accueil</NavLink>
          <NavLink to="/films" className={styleLien}>Films</NavLink>
          <NavLink to="/ajouter" className={styleLien}>Ajouter</NavLink>
          <NavLink to="/favoris" className={styleLien}>
            Favoris <span className="badge text-bg-warning">{nbFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}