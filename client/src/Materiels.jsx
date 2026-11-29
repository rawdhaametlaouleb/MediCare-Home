import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/materiels";

function Materiels() {
  const [materiels, setMateriels] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  const [form, setForm] = useState({
    nom: "",
    categorie: "",
    description: "",
    prixLocation: "",
    disponibilite: "Disponible",
    mode: "Location",
    image: ""
  });

  const chargerMateriels = async () => {
    try {
      const res = await axios.get(API);
      setMateriels(res.data);
    } catch (error) {
      setErreur("Impossible de charger le matériel.");
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerMateriels();
  }, []);

  const changerForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const ajouterMateriel = async (e) => {
    e.preventDefault();
    setMessage("");
    setErreur("");

    try {
      await axios.post(API, {
        ...form,
        prixLocation: Number(form.prixLocation) || 0
      });

      setMessage("Matériel ajouté avec succès !");
      setForm({
        nom: "",
        categorie: "",
        description: "",
        prixLocation: "",
        disponibilite: "Disponible",
        mode: "Location",
        image: ""
      });

      chargerMateriels();
    } catch (error) {
      setErreur(error.response?.data?.message || "Erreur lors de l'ajout.");
    }
  };

  const supprimerMateriel = async (id) => {
    if (!window.confirm("Supprimer ce matériel ?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      setMessage("Matériel supprimé avec succès.");
      chargerMateriels();
    } catch (error) {
      setErreur("Impossible de supprimer ce matériel.");
    }
  };

  const changerDisponibilite = async (materiel) => {
    const nouvelleDisponibilite =
      materiel.disponibilite === "Disponible"
        ? "Indisponible"
        : "Disponible";

    try {
      await axios.put(`${API}/${materiel._id}`, {
        disponibilite: nouvelleDisponibilite
      });
      chargerMateriels();
    } catch (error) {
      setErreur("Impossible de modifier la disponibilité.");
    }
  };

  return (
    <div className="patients-section">
      <div className="section-top">
        <div>
          <h2>Catalogue du matériel médical</h2>
          <p>Gestion des équipements pour les soins à domicile</p>
        </div>
      </div>

      {message && <div className="message">{message}</div>}
      {erreur && <div className="error">{erreur}</div>}

      <div className="stats">
        <div className="stat-card">
          <h3>Total équipements</h3>
          <strong>{materiels.length}</strong>
        </div>
        <div className="stat-card">
          <h3>Disponibles</h3>
          <strong>
            {materiels.filter(m => m.disponibilite === "Disponible").length}
          </strong>
        </div>
        <div className="stat-card">
          <h3>Indisponibles</h3>
          <strong>
            {materiels.filter(m => m.disponibilite === "Indisponible").length}
          </strong>
        </div>
      </div>

      <div className="patient-form">
        <h3>Ajouter un équipement</h3>

        <form onSubmit={ajouterMateriel}>
          <div className="form-grid">
            <input
              name="nom"
              placeholder="Nom du matériel"
              value={form.nom}
              onChange={changerForm}
              required
            />

            <select
              name="categorie"
              value={form.categorie}
              onChange={changerForm}
              required
            >
              <option value="">Choisir une catégorie</option>
              <option value="Mobilité">Mobilité</option>
              <option value="Lit et confort">Lit et confort</option>
              <option value="Surveillance médicale">Surveillance médicale</option>
              <option value="Soins">Soins</option>
              <option value="Autre">Autre</option>
            </select>

            <input
              name="prixLocation"
              type="number"
              min="0"
              placeholder="Prix de location (DT)"
              value={form.prixLocation}
              onChange={changerForm}
            />

            <select
              name="mode"
              value={form.mode}
              onChange={changerForm}
            >
              <option value="Location">Location</option>
              <option value="Prêt">Prêt</option>
            </select>

            <select
              name="disponibilite"
              value={form.disponibilite}
              onChange={changerForm}
            >
              <option value="Disponible">Disponible</option>
              <option value="Indisponible">Indisponible</option>
            </select>

            <input
              name="image"
              placeholder="Lien de l'image (optionnel)"
              value={form.image}
              onChange={changerForm}
            />
          </div>

          <textarea
            name="description"
            placeholder="Description du matériel..."
            value={form.description}
            onChange={changerForm}
            rows="3"
          />

          <button type="submit">Ajouter équipement</button>
        </form>
      </div>

      <div className="table-container">
        <h3>Liste des équipements</h3>

        {chargement ? (
          <p>Chargement...</p>
        ) : materiels.length === 0 ? (
          <p>Aucun équipement ajouté pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Matériel</th>
                <th>Catégorie</th>
                <th>Prix (DT)</th>
                <th>Mode</th>
                <th>Disponibilité</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {materiels.map(materiel => (
                <tr key={materiel._id}>
                  <td>
                    <strong>{materiel.nom}</strong>
                    <br />
                    <small>{materiel.description}</small>
                  </td>
                  <td>{materiel.categorie}</td>
                  <td>{materiel.prixLocation} DT</td>
                  <td>{materiel.mode}</td>
                  <td>
                    <span className="status">
                      {materiel.disponibilite}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => changerDisponibilite(materiel)}
                    >
                      Changer statut
                    </button>

                    <button
                      type="button"
                      onClick={() => supprimerMateriel(materiel._id)}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Materiels;
