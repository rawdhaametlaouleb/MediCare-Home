
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/rendezvous";
const API_PATIENTS = "http://localhost:5000/api/patients";

const formulaireVide = {
  patientId: "",
  medecin: "",
  specialite: "",
  dateRendezvous: "",
  lieu: "",
  motif: "",
  statut: "Planifie"
};

function Rendezvous() {
  const [rendezvous, setRendezvous] = useState([]);
  const [patients, setPatients] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(formulaireVide);
  const [recherchePatient, setRecherchePatient] = useState("");
  const [rendezvousModifie, setRendezvousModifie] = useState(null);

  const chargerRendezvous = async () => {
    try {
      const response = await axios.get(API);
      setRendezvous(response.data);
    } catch (error) {
      setErreur("Impossible de charger les rendez-vous.");
    } finally {
      setLoading(false);
    }
  };

  const chargerPatients = async () => {
    try {
      const response = await axios.get(API_PATIENTS);
      const donnees = Array.isArray(response.data)
        ? response.data
        : response.data.patients || [];
      setPatients(donnees);
    } catch (error) {
      setErreur("Impossible de charger les patients.");
    }
  };

  useEffect(() => {
    chargerRendezvous();
    chargerPatients();
  }, []);

  const changerForm = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const reinitialiserFormulaire = () => {
    setForm(formulaireVide);
    setRecherchePatient("");
    setRendezvousModifie(null);
  };

  const enregistrerRendezvous = async (e) => {
    e.preventDefault();
    setErreur("");
    setMessage("");

    try {
      const donnees = {
        ...form,
        dateRendezvous: new Date(form.dateRendezvous).toISOString()
      };

      if (rendezvousModifie) {
        await axios.put(`${API}/${rendezvousModifie}`, donnees);
        setMessage("Rendez-vous modifié avec succès !");
      } else {
        await axios.post(API, donnees);
        setMessage("Rendez-vous ajouté avec succès !");
      }

      reinitialiserFormulaire();
      await chargerRendezvous();
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        "Erreur lors de l'enregistrement du rendez-vous."
      );
    }
  };

  const preparerModification = (r) => {
    setRendezvousModifie(r._id);

    setForm({
      patientId: r.patientId?._id || r.patientId || "",
      medecin: r.medecin || "",
      specialite: r.specialite || "",
      dateRendezvous: r.dateRendezvous
        ? new Date(new Date(r.dateRendezvous).getTime() -
          new Date(r.dateRendezvous).getTimezoneOffset() * 60000)
          .toISOString().slice(0, 16)
        : "",
      lieu: r.lieu || "",
      motif: r.motif || "",
      statut: r.statut || "Planifie"
    });

    setRecherchePatient("");
    setMessage("");
    setErreur("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const supprimerRendezvous = async (id) => {
    const confirmation = window.confirm(
      "T'es sûr de vouloir supprimer ce rendez-vous ?"
    );

    if (!confirmation) return;

    try {
      await axios.delete(`${API}/${id}`);
      setMessage("Rendez-vous supprimé avec succès !");

      if (rendezvousModifie === id) {
        reinitialiserFormulaire();
      }

      await chargerRendezvous();
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        "Erreur lors de la suppression."
      );
    }
  };

  const rendezvousFiltres = rendezvous.filter((r) => {
    const nomPatient =
      `${r.patientId?.nom || ""} ${r.patientId?.prenom || ""}`;

    return (
      nomPatient.toLowerCase().includes(recherche.toLowerCase()) ||
      (r.medecin || "").toLowerCase().includes(recherche.toLowerCase()) ||
      (r.specialite || "").toLowerCase().includes(recherche.toLowerCase())
    );
  });

  const patientsFiltres = patients.filter((p) =>
    `${p.nom} ${p.prenom} ${p.email}`
      .toLowerCase()
      .includes(recherchePatient.toLowerCase())
  ).slice(0, 50);

  return (
    <section className="patients-section">
      <div className="section-top">
        <div>
          <h2>Gestion des rendez-vous</h2>
          <p>Suivi des rendez-vous médicaux des patients.</p>
        </div>

        <input
          type="text"
          placeholder="Rechercher patient ou médecin..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Total rendez-vous</span>
          <strong>{rendezvous.length}</strong>
        </div>

        <div className="stat-card">
          <span>Planifiés</span>
          <strong>{rendezvous.filter(r => r.statut === "Planifie").length}</strong>
        </div>

        <div className="stat-card">
          <span>Effectués</span>
          <strong>{rendezvous.filter(r => r.statut === "Effectue").length}</strong>
        </div>

        <div className="stat-card">
          <span>Annulés</span>
          <strong>{rendezvous.filter(r => r.statut === "Annule").length}</strong>
        </div>
      </div>

      <div className="stat-card" style={{ marginBottom: "25px", padding: "25px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          {rendezvousModifie
            ? "✏️ Modifier le rendez-vous"
            : "➕ Ajouter un rendez-vous"}
        </h2>

        <form onSubmit={enregistrerRendezvous}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "18px"
          }}>
            <div>
              <label>Rechercher un patient</label>
              <input
                type="text"
                placeholder="Nom ou email du patient..."
                value={recherchePatient}
                onChange={(e) => {
                  setRecherchePatient(e.target.value);
                  setForm({ ...form, patientId: "" });
                }}
              />

              <label>Choisir le patient</label>
              <select
                name="patientId"
                value={form.patientId}
                onChange={changerForm}
                required
              >
                <option value="">-- Sélectionner --</option>
                {patientsFiltres.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.nom} {p.prenom} - {p.email}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Médecin</label>
              <input
                type="text"
                name="medecin"
                placeholder="Ex: Dr Amira"
                value={form.medecin}
                onChange={changerForm}
                required
              />
            </div>

            <div>
              <label>Spécialité</label>
              <input
                type="text"
                name="specialite"
                placeholder="Ex: Cardiologie"
                value={form.specialite}
                onChange={changerForm}
                required
              />
            </div>

            <div>
              <label>Date et heure</label>
              <input
                type="datetime-local"
                name="dateRendezvous"
                value={form.dateRendezvous}
                onChange={changerForm}
                min={new Date().toISOString().slice(0, 16)}
                required
              />
            </div>

            <div>
              <label>Lieu</label>
              <input
                type="text"
                name="lieu"
                placeholder="Ex: Centre médical"
                value={form.lieu}
                onChange={changerForm}
                required
              />
            </div>

            <div>
              <label>Motif</label>
              <input
                type="text"
                name="motif"
                placeholder="Ex: Contrôle médical"
                value={form.motif}
                onChange={changerForm}
                required
              />
            </div>

            <div>
              <label>Statut</label>
              <select name="statut" value={form.statut} onChange={changerForm}>
                <option value="Planifie">Planifié</option>
                <option value="Effectue">Effectué</option>
                <option value="Annule">Annulé</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "22px" }}>
            <button
              type="submit"
              style={{
                padding: "12px 25px",
                background: "#16a89b",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              {rendezvousModifie ? "Enregistrer les modifications" : "+ Ajouter le rendez-vous"}
            </button>

            {rendezvousModifie && (
              <button
                type="button"
                onClick={reinitialiserFormulaire}
                style={{
                  padding: "12px 25px",
                  background: "#64748b",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Annuler modification
              </button>
            )}
          </div>
        </form>

        {message && <p className="message">{message}</p>}
        {erreur && <p className="error">{erreur}</p>}
      </div>

      {loading && <p className="message">Chargement...</p>}

      {!loading && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Email</th>
                <th>Médecin</th>
                <th>Spécialité</th>
                <th>Date</th>
                <th>Lieu</th>
                <th>Motif</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rendezvousFiltres.map((r) => (
                <tr key={r._id}>
                  <td>
                    {r.patientId
                      ? `${r.patientId.nom} ${r.patientId.prenom}`
                      : "Patient inconnu"}
                  </td>
                  <td className="email-cell">{r.patientId?.email || "-"}</td>
                  <td>{r.medecin}</td>
                  <td>{r.specialite || "-"}</td>
                  <td>
                    {r.dateRendezvous
                      ? new Date(r.dateRendezvous).toLocaleString("fr-FR")
                      : "-"}
                  </td>
                  <td>{r.lieu || "-"}</td>
                  <td>{r.motif || "-"}</td>
                  <td>
                    <span className={`status ${
                      r.statut === "Planifie"
                        ? "suivi"
                        : r.statut === "Effectue"
                        ? "termine"
                        : "annule"
                    }`}>
                      {r.statut}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => preparerModification(r)}
                        title="Modifier"
                        style={{
                          padding: "7px 10px",
                          border: "none",
                          borderRadius: "6px",
                          background: "#2563eb",
                          color: "white",
                          cursor: "pointer"
                        }}
                      >
                        ✏️
                      </button>

                      <button
                        type="button"
                        onClick={() => supprimerRendezvous(r._id)}
                        title="Supprimer"
                        style={{
                          padding: "7px 10px",
                          border: "none",
                          borderRadius: "6px",
                          background: "#dc2626",
                          color: "white",
                          cursor: "pointer"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {rendezvousFiltres.length === 0 && (
            <p className="message">Aucun rendez-vous trouvé.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Rendezvous;
