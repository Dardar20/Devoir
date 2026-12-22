//Favoris.jsx
import FilmList from "../components/FilmList";
export default function Favoris({ films, favoris, onToggleFavori }) {
  const Filmsfavoris = films.filter((film) => favoris.includes(film.id)); // Remplacez par la liste réelle des films favoris
  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      {Filmsfavoris.length > 0 ? (
        <>
          <p className="text-secondary">{Filmsfavoris.length} film(s) favori(s)</p>
          <FilmList films={Filmsfavoris} favoris={favoris} onToggleFavori={onToggleFavori} />
        </>
      ) : (
        <p className="text-center text-secondary">Aucun film favori.</p>
      )}
    </div>
  );
}
