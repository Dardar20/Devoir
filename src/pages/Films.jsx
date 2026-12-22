import { useState } from "react";
import FilmList from "../components/FilmList";

export default function Films({ films, favoris, onToggleFavori }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.trim().toLowerCase())
  );

  function toggleFavori(id) {
  setFavoris(
    favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
  );
}
  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{filmsFiltres.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button className="btn btn-outline-secondary" onClick={() => setRecherche("")}>
          Effacer
        </button>
      </div>

      {filmsFiltres.length > 0 ? (
        <FilmList films={filmsFiltres} favoris={favoris} onToggleFavori={onToggleFavori} />
      ) : (
        <p className="text-center text-secondary">Aucun film trouvé.</p>
      )}
    </div>
  );
}