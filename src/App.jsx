import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

const filmsdeDepart = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception",
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic",
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar",
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight",
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator",
  },
];
function ajouterFilm(film) {
  setFilms([...films, { ...film, id: Date.now() }]);
}

export default function App() {
  const [films, setFilms] = useState(filmsdeDepart);
  const [favoris, setFavoris] = useState([]);

  function toggleFavori(id) {
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id],
    );
  }
  function ajouterFilm(film) {
    setFilms([...films, { ...film, id: Date.now() }]);
  }
  function supprimerFilm(id) {
    const index = films.findIndex((film) => film.id === id);
    if (index === -1) return; // film introuvable : on ne fait rien

    setFilms([...films.slice(0, index), ...films.slice(index + 1)]);
    setFavoris(favoris.filter((f) => f !== id));
  }
  return (
    <BrowserRouter>
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                favoris={favoris}
                onToggleFavori={toggleFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
