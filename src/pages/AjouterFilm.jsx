//Fichier AjouterFilm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const formVide = { titre: "", realisateur: "", annee: "", note: "", genre: "", image: "" };

function AjouterFilm({ onAjouter }) {
  const [formData, setFormData] = useState(formVide);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAjouter({
      ...formData,
      annee: parseInt(formData.annee, 10),
      note: parseInt(formData.note)
    });
    setFormData(formVide);
    navigate("/films");
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        <form className="card card-body shadow-sm" onSubmit={handleSubmit}>
         
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input className="form-control" name="titre" value={formData.titre} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input className="form-control" name="realisateur" value={formData.realisateur} onChange={handleChange} required />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" name="annee" value={formData.annee} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" className="form-control" name="note" value={formData.note} onChange={handleChange} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select className="form-select" name="genre" value={formData.genre} onChange={handleChange} required>
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
              <option>Horreur</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label">URL de l'affiche (facultatif)</label>
            <input type="url" className="form-control" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" onClick={() => setFormData(formVide)}>
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AjouterFilm;