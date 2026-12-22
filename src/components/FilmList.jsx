import FilmCard from "./FilmCard";

export default function FilmList({ films, favoris, onToggleFavori }) {
    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {films.map((film) => (
                <div className="col" key={film.id}>
                    <FilmCard
                        film={film}
                        isFavori={favoris.includes(film.id)}
                        onToggleFavori={() => onToggleFavori(film.id)}
                    />
                </div>
            ))}
        </div>
    )
}