export default function FilmCard({ film, isFavori, onToggleFavori }) {
    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{film.titre}</h5>
                <p className="card-text">
                    <strong>Realisateur:</strong> {film.realisateur}<br />
                    <strong>Année:</strong> {film.annee}<br />
                    <strong>Genre:</strong> {film.genre}<br />
                    <strong>Note:</strong> {film.note}
                </p>
                <button
                    className={`btn ${isFavori ? "btn-danger" : "btn-outline-danger"}`}
                    onClick={onToggleFavori}
                >
                    {isFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
                </button>
            </div>
        </div>
    )
}