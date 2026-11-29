import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/medicaments";
const API_PATIENTS = "http://localhost:5000/api/patients";

const formulaireInitial = {
  patientId: "",
  nomMedicament: "",
  dosage: "",
  frequence: "Une fois par jour",
  horaires: [""],
  dateDebut: "",
  dateFin: "",
  statut: "En attente",
  instructions: ""
};

function Medicaments() {
  const [medicaments, setMedicaments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [medicamentModifie, setMedicamentModifie] = useState(null);
  const [formData, setFormData] = useState(formulaireInitial);

  useEffect(() => {
    chargerPatients();
    chargerMedicaments();
  }, []);

  const chargerPatients = async () => {
    try {
      const response = await axios.get(API_PATIENTS);
      setPatients(response.data.patients || response.data);
    } catch (err) {
      setError("Impossible de charger les patients.");
    }
  };

  const chargerMedicaments = async () => {
    try {
      const response = await axios.get(API);
      setMedicaments(response.data);
    } catch (err) {
      setError("Impossible de charger les médicaments.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const changerHoraire = (index, valeur) => {
    const nouveauxHoraires = [...formData.horaires];
    nouveauxHoraires[index] = valeur;
    setFormData({ ...formData, horaires: nouveauxHoraires });
  };

  const ajouterHoraire = () => {
    setFormData({
      ...formData,
      horaires: [...formData.horaires, ""]
    });
  };

  const supprimerHoraire = (index) => {
    setFormData({
      ...formData,
      horaires: formData.horaires.filter((_, i) => i !== index)
    });
  };

  const ajouterMedicament = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const donnees = {
        ...formData,
        dateDebut: new Date(formData.dateDebut),
        dateFin: formData.dateFin ? new Date(formData.dateFin) : null,
        horaires: formData.horaires.filter((h) => h.trim() !== "")
      };

      if (medicamentModifie) {
        await axios.put(`${API}/${medicamentModifie}`, donnees);
        setMessage("Médicament modifié avec succès !");
      } else {
        await axios.post(API, donnees);
        setMessage("Médicament ajouté avec succès !");
      }

      setFormData(formulaireInitial);
      setMedicamentModifie(null);
      await chargerMedicaments();
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Erreur lors de l'enregistrement du médicament."
      );
    }
  };

  const preparerModification = (m) => {
    setMedicamentModifie(m._id);

    setFormData({
      patientId: m.patientId?._id || m.patientId || "",
      nomMedicament: m.nomMedicament || "",
      dosage: m.dosage || "",
      frequence: m.frequence || "Une fois par jour",
      horaires: m.horaires?.length ? [...m.horaires] : [""],
      dateDebut: m.dateDebut ? new Date(m.dateDebut).toISOString().slice(0, 10) : "",
      dateFin: m.dateFin ? new Date(m.dateFin).toISOString().slice(0, 10) : "",
      statut: m.statut || "En attente",
      instructions: m.instructions || ""
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const annulerModification = () => {
    setMedicamentModifie(null);
    setFormData(formulaireInitial);
    setMessage("");
    setError("");
  };

  const modifierStatut = async (id, statut) => {
    try {
      await axios.put(`${API}/${id}/statut`, { statut });
      await chargerMedicaments();
      setMessage("Statut modifié avec succès !");
    } catch (err) {
      setError("Erreur lors de la modification du statut.");
    }
  };

  const supprimerMedicament = async (id) => {
    if (!window.confirm("Voulez-vous supprimer ce médicament ?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      setMedicaments((anciens) => anciens.filter((m) => m._id !== id));
      setMessage("Médicament supprimé avec succès.");

      if (medicamentModifie === id) {
        annulerModification();
      }
    } catch (err) {
      setError("Erreur lors de la suppression.");
    }
  };

  return (
    <section className="patients-section">
      <div className="section-top">
        <div>
          <h2>Gestion des médicaments</h2>
          <p>Organisation et suivi des prises de médicaments</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Total médicaments</h3>
          <strong>{medicaments.length}</strong>
        </div>
        <div className="stat-card">
          <h3>En attente</h3>
          <strong>{medicaments.filter((m) => m.statut === "En attente").length}</strong>
        </div>
        <div className="stat-card">
          <h3>Pris</h3>
          <strong>{medicaments.filter((m) => m.statut === "Pris").length}</strong>
        </div>
        <div className="stat-card">
          <h3>Oubliés</h3>
          <strong>{medicaments.filter((m) => m.statut === "Oublié").length}</strong>
        </div>
      </div>

      {message && <p className="message">{message}</p>}
      {error && <p className="error">{error}</p>}

      <div className="patient-form">
        <h3>
          {medicamentModifie ? "Modifier le médicament" : "Ajouter un médicament"}
        </h3>

        <form onSubmit={ajouterMedicament}>
          <label>Patient concerné</label>
          <select name="patientId" value={formData.patientId} onChange={handleChange} required>
            <option value="">Choisir un patient</option>
            {patients.map((p) => (
              <option key={p._id} value={p._id}>
                {p.nom} {p.prenom}
              </option>
            ))}
          </select>

          <label>Nom du médicament</label>
          <input name="nomMedicament" value={formData.nomMedicament} onChange={handleChange} placeholder="Ex: Paracétamol" required />

          <label>Dosage</label>
          <input name="dosage" value={formData.dosage} onChange={handleChange} placeholder="Ex: 500 mg" required />

          <label>Fréquence</label>
          <select name="frequence" value={formData.frequence} onChange={handleChange}>
            <option>Une fois par jour</option>
            <option>Deux fois par jour</option>
            <option>Trois fois par jour</option>
            <option>Quatre fois par jour</option>
            <option>Selon prescription</option>
          </select>

          <label>Horaires de prise</label>
          {formData.horaires.map((horaire, index) => (
            <div key={index} style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
              <input type="time" value={horaire} onChange={(e) => changerHoraire(index, e.target.value)} />
              {formData.horaires.length > 1 && (
                <button type="button" onClick={() => supprimerHoraire(index)}>Supprimer</button>
              )}
            </div>
          ))}

          <button type="button" onClick={ajouterHoraire}>+ Ajouter un horaire</button>

          <label>Date début</label>
          <input type="date" name="dateDebut" value={formData.dateDebut} onChange={handleChange} required />

          <label>Date fin</label>
          <input type="date" name="dateFin" value={formData.dateFin} onChange={handleChange} />

          <label>Instructions</label>
          <textarea name="instructions" value={formData.instructions} onChange={handleChange} placeholder="Ex: À prendre après le repas..." rows="3" />

          <button type="submit" disabled={patients.length === 0}>
            {medicamentModifie ? "Enregistrer les modifications" : "Enregistrer le médicament"}
          </button>

          {medicamentModifie && (
            <button type="button" onClick={annulerModification}>
              Annuler la modification
            </button>
          )}
        </form>
      </div>

      <div className="table-container">
        <h3>Liste des médicaments</h3>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Médicament</th>
                <th>Dosage</th>
                <th>Fréquence</th>
                <th>Horaires</th>
                <th>Date début</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {medicaments.length === 0 ? (
                <tr><td colSpan="8">Aucun médicament enregistré.</td></tr>
              ) : (
                medicaments.map((m) => (
                  <tr key={m._id}>
                    <td>{m.patientId ? `${m.patientId.nom} ${m.patientId.prenom}` : "Patient"}</td>
                    <td>{m.nomMedicament}</td>
                    <td>{m.dosage}</td>
                    <td>{m.frequence}</td>
                    <td>{m.horaires?.join(", ") || "-"}</td>
                    <td>{new Date(m.dateDebut).toLocaleDateString("fr-FR")}</td>
                    <td>
                      <select value={m.statut} onChange={(e) => modifierStatut(m._id, e.target.value)}>
                        <option>En attente</option>
                        <option>Pris</option>
                        <option>Oublié</option>
                      </select>
                    </td>
                    <td>
                      <button type="button" onClick={() => preparerModification(m)}>
                        ✏️ Modifier
                      </button>
                      <button type="button" onClick={() => supprimerMedicament(m._id)}>
                        🗑️ Supprimer
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default Medicaments;
