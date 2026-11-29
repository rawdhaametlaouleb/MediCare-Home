import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function DemandesMateriel() {
  const [demandes, setDemandes] = useState([]);
  const [patients, setPatients] = useState([]);
  const [materiels, setMateriels] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  const [form, setForm] = useState({
    patientId: "",
    materielId: "",
    dateDebut: "",
    dateFin: "",
    quantite: 1,
    mode: "Location",
    description: ""
  });

  const chargerDonnees = async () => {
    try {
      const [resDemandes, resPatients, resMateriels] =
        await Promise.all([
          axios.get(`${API}/demandes-materiel`),
          axios.get(`${API}/patients`),
          axios.get(`${API}/materiels`)
        ]);

      setDemandes(resDemandes.data);

      const listePatients = Array.isArray(resPatients.data)
        ? resPatients.data
        : resPatients.data.patients || [];

      setPatients(listePatients);
      setMateriels(Array.isArray(resMateriels.data) ? resMateriels.data : []);
    } catch (error) {
      setErreur("Impossible de charger les données.");
    } finally {
      setChargement(false);
    }
  };

  useEffect(() => {
    chargerDonnees();
  }, []);

  const changerForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const ajouterDemande = async (e) => {
    e.preventDefault();
    setMessage("");
    setErreur("");

    try {
      await axios.post(`${API}/demandes-materiel`, {
        ...form,
        quantite: Number(form.quantite),
        dateFin: form.dateFin || undefined
      });

      setMessage("Demande créée avec succès !");

      setForm({
        patientId: "",
        materielId: "",
        dateDebut: "",
        dateFin: "",
        quantite: 1,
        mode: "Location",
        description: ""
      });

      await chargerDonnees();
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        "Erreur lors de la création de la demande."
      );
    }
  };

  const changerStatut = async (id, statut) => {
    try {
      await axios.put(`${API}/demandes-materiel/${id}/statut`, {
        statut
      });

      setMessage("Statut modifié avec succès !");
      await chargerDonnees();
    } catch (error) {
      setErreur("Impossible de modifier le statut.");
    }
  };

  const supprimerDemande = async (id) => {
    if (!window.confirm("Supprimer cette demande ?")) return;

    try {
      await axios.delete(`${API}/demandes-materiel/${id}`);
      setMessage("Demande supprimée avec succès !");
      await chargerDonnees();
    } catch (error) {
      setErreur("Impossible de supprimer la demande.");
    }
  };

  const nomPatient = (patient) => {
    if (!patient) return "Patient inconnu";
    return `${patient.prenom || ""} ${patient.nom || ""}`.trim();
  };

  const nomMateriel = (materiel) => {
    return materiel?.nom || "Matériel inconnu";
  };

  const demandesEnAttente = demandes.filter(
    d => d.statut === "En attente"
  ).length;

  const demandesAcceptees = demandes.filter(
    d => d.statut === "Acceptée"
  ).length;

  if (chargement) {
    return <div className="patients-section">Chargement...</div>;
  }

  return (
    <div className="patients-section">

      <div className="section-top">
        <div>
          <h2>Demandes de matériel médical</h2>
          <p>Gestion des demandes de location et de prêt</p>
        </div>
      </div>

      {message && <div className="message">{message}</div>}
      {erreur && <div className="error">{erreur}</div>}

      <div className="stats">
        <div className="stat-card">
          <h3>Total demandes</h3>
          <strong>{demandes.length}</strong>
        </div>

        <div className="stat-card">
          <h3>En attente</h3>
          <strong>{demandesEnAttente}</strong>
        </div>

        <div className="stat-card">
          <h3>Acceptées</h3>
          <strong>{demandesAcceptees}</strong>
        </div>
      </div>

      <div className="patient-form">
        <h3>Créer une demande de matériel</h3>

        <form onSubmit={ajouterDemande}>
          <div className="form-grid">

            <select
              name="patientId"
              value={form.patientId}
              onChange={changerForm}
              required
            >
              <option value="">Choisir un patient</option>
              {patients.map(patient => (
                <option key={patient._id} value={patient._id}>
                  {nomPatient(patient)}
                </option>
              ))}
            </select>

            <select
              name="materielId"
              value={form.materielId}
              onChange={changerForm}
              required
            >
              <option value="">Choisir un matériel</option>
              {materiels
                .filter(m => m.disponibilite === "Disponible")
                .map(materiel => (
                  <option key={materiel._id} value={materiel._id}>
                    {materiel.nom} - {materiel.mode}
                  </option>
                ))}
            </select>

            <input
              type="date"
              name="dateDebut"
              value={form.dateDebut}
              onChange={changerForm}
              required
            />

            <input
              type="date"
              name="dateFin"
              value={form.dateFin}
              onChange={changerForm}
              min={form.dateDebut || undefined}
              placeholder="Date fin"
            />

            <input
              type="number"
              name="quantite"
              min="1"
              value={form.quantite}
              onChange={changerForm}
              required
            />

            <select
              name="mode"
              value={form.mode}
              onChange={changerForm}
            >
              <option value="Location">Location</option>
              <option value="Prêt">Prêt</option>
            </select>

          </div>

          <textarea
            name="description"
            placeholder="Description ou détails supplémentaires..."
            value={form.description}
            onChange={changerForm}
            rows="3"
          />

          <button type="submit">
            Envoyer la demande
          </button>
        </form>
      </div>

      <div className="table-container">
        <h3>Liste des demandes</h3>

        {demandes.length === 0 ? (
          <p>Aucune demande pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Matériel</th>
                <th>Date début</th>
                <th>Date fin</th>
                <th>Quantité</th>
                <th>Mode</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {demandes.map(demande => (
                <tr key={demande._id}>
                  <td>{nomPatient(demande.patientId)}</td>

                  <td>{nomMateriel(demande.materielId)}</td>

                  <td>
                    {demande.dateDebut
                      ? new Date(demande.dateDebut).toLocaleDateString("fr-FR")
                      : "-"}
                  </td>

                  <td>
                    {demande.dateFin
                      ? new Date(demande.dateFin).toLocaleDateString("fr-FR")
                      : "-"}
                  </td>

                  <td>{demande.quantite}</td>
                  <td>{demande.mode}</td>

                  <td>
                    <select
                      value={demande.statut}
                      onChange={e =>
                        changerStatut(demande._id, e.target.value)
                      }
                    >
                      <option value="En attente">En attente</option>
                      <option value="Acceptée">Acceptée</option>
                      <option value="Refusée">Refusée</option>
                      <option value="Terminée">Terminée</option>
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
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

export default DemandesMateriel;
