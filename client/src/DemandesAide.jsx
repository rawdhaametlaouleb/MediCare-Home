import { useEffect, useState } from "react";
import axios from "axios";

const API_DEMANDES = "http://localhost:5000/api/demandes-aide";
const API_PATIENTS = "http://localhost:5000/api/patients";

function DemandesAide() {
  const [patients, setPatients] = useState([]);
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    patientId: "",
    nomFamille: "",
    telephone: "",
    typeAide: "Remplacement visite",
    dateDemande: "",
    heureDemande: "",
    description: ""
  });

  useEffect(() => {
    chargerPatients();
    chargerDemandes();
  }, []);

  const chargerPatients = async () => {
    try {
      const response = await axios.get(API_PATIENTS);
      setPatients(response.data.patients || response.data);
    } catch (err) {
      setError("Impossible de charger les patients.");
    }
  };

  const chargerDemandes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_DEMANDES);
      setDemandes(response.data);
    } catch (err) {
      setError("Impossible de charger les demandes.");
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

  const ajouterDemande = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await axios.post(API_DEMANDES, {
        ...formData,
        dateDemande: new Date(
          `${formData.dateDemande}T${formData.heureDemande || "09:00"}`
        )
      });

      setMessage("Demande ajoutée avec succès !");
      setFormData({
        patientId: "",
        nomFamille: "",
        telephone: "",
        typeAide: "Remplacement visite",
        dateDemande: "",
        heureDemande: "",
        description: ""
      });

      chargerDemandes();
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Erreur lors de l'ajout de la demande."
      );
    }
  };

  const modifierStatut = async (id, statut) => {
    try {
      await axios.put(`${API_DEMANDES}/${id}/statut`, { statut });
      chargerDemandes();
      setMessage("Statut modifié avec succès !");
    } catch (err) {
      setError("Erreur lors de la modification du statut.");
    }
  };

  const supprimerDemande = async (id) => {
    if (!window.confirm("Voulez-vous supprimer cette demande ?")) return;

    try {
      await axios.delete(`${API_DEMANDES}/${id}`);
      setDemandes(demandes.filter((d) => d._id !== id));
      setMessage("Demande supprimée avec succès.");
    } catch (err) {
      setError("Erreur lors de la suppression.");
    }
  };

  return (
    <section className="patients-section">
      <div className="section-top">
        <div>
          <h2>Espace familial</h2>
          <p>Coordination des visites et des aides à domicile</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Total demandes</h3>
          <strong>{demandes.length}</strong>
        </div>

        <div className="stat-card">
          <h3>En attente</h3>
          <strong>
            {demandes.filter((d) => d.statut === "En attente").length}
          </strong>
        </div>

        <div className="stat-card">
          <h3>Acceptées</h3>
          <strong>
            {demandes.filter((d) => d.statut === "Acceptée").length}
          </strong>
        </div>
      </div>

      {message && <p className="message">{message}</p>}
      {error && <p className="error">{error}</p>}

      <div className="patient-form">
        <h3>Nouvelle demande d'aide</h3>

        <form onSubmit={ajouterDemande}>
          <label>Patient concerné</label>
          <select
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            required
          >
            <option value="">Choisir un patient</option>
            {patients.map((patient) => (
              <option key={patient._id} value={patient._id}>
                {patient.nom} {patient.prenom}
              </option>
            ))}
          </select>

          <label>Nom du membre de famille</label>
          <input
            type="text"
            name="nomFamille"
            placeholder="Nom et prénom"
            value={formData.nomFamille}
            onChange={handleChange}
            required
          />

          <label>Téléphone</label>
          <input
            type="tel"
            name="telephone"
            placeholder="Numéro de téléphone"
            value={formData.telephone}
            onChange={handleChange}
            required
          />

          <label>Type d'aide</label>
          <select
            name="typeAide"
            value={formData.typeAide}
            onChange={handleChange}
          >
            <option>Remplacement visite</option>
            <option>Infirmier à domicile</option>
            <option>Aide quotidienne</option>
            <option>Autre</option>
          </select>

          <label>Date de la demande</label>
          <input
            type="date"
            name="dateDemande"
            value={formData.dateDemande}
            onChange={handleChange}
            required
          />

          <label>Heure souhaitée</label>
          <input
            type="time"
            name="heureDemande"
            value={formData.heureDemande}
            onChange={handleChange}
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Décrire le besoin de la famille..."
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit" disabled={patients.length === 0}>
            Envoyer la demande
          </button>
        </form>
      </div>

      <div className="table-container">
        <h3>Liste des demandes familiales</h3>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Famille</th>
                <th>Téléphone</th>
                <th>Type d'aide</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {demandes.length === 0 ? (
                <tr>
                  <td colSpan="7">Aucune demande pour le moment.</td>
                </tr>
              ) : (
                demandes.map((demande) => (
                  <tr key={demande._id}>
                    <td>
                      {demande.patientId
                        ? `${demande.patientId.nom} ${demande.patientId.prenom}`
                        : "Patient"}
                    </td>
                    <td>{demande.nomFamille}</td>
                    <td>{demande.telephone}</td>
                    <td>{demande.typeAide}</td>
                    <td>
                      {new Date(demande.dateDemande).toLocaleDateString("fr-FR")}
                      {demande.heureDemande &&
                        ` à ${demande.heureDemande}`}
                    </td>
                    <td>
                      <select
                        value={demande.statut}
                        onChange={(e) =>
                          modifierStatut(demande._id, e.target.value)
                        }
                      >
                        <option>En attente</option>
                        <option>Acceptée</option>
                        <option>Infirmier affecté</option>
                        <option>Terminée</option>
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => supprimerDemande(demande._id)}
                      >
                        Supprimer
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

export default DemandesAide;
