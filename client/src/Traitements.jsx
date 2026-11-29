import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/traitements";

function Traitements() {
  const [traitements, setTraitements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");
  const [recherche, setRecherche] = useState("");

  const chargerTraitements = async () => {
    try {
      setLoading(true);
      setErreur("");

      const response = await axios.get(API);
      setTraitements(response.data);
    } catch (error) {
      setErreur("Impossible de charger les traitements.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerTraitements();
  }, []);

  const traitementsFiltres = traitements.filter((t) => {
    const nomPatient =
      `${t.patientId?.nom || ""} ${t.patientId?.prenom || ""}`;

    return (
      nomPatient.toLowerCase().includes(recherche.toLowerCase()) ||
      (t.nomTraitement || "").toLowerCase().includes(recherche.toLowerCase())
    );
  });

  return (
    <section className="patients-section">
      <div className="section-top">
        <div>
          <h2>Gestion des traitements</h2>
          <p>Liste des traitements prescrits aux patients.</p>
        </div>

        <input
          type="text"
          placeholder="Rechercher un patient ou traitement..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Total des traitements</span>
          <strong>{traitements.length}</strong>
        </div>

        <div className="stat-card">
          <span>Traitements en cours</span>
          <strong>
            {traitements.filter(t => t.statut === "En cours").length}
          </strong>
        </div>

        <div className="stat-card">
          <span>Traitements terminés</span>
          <strong>
            {traitements.filter(t => t.statut === "Termine").length}
          </strong>
        </div>
      </div>

      {loading && <p className="message">Chargement...</p>}
      {erreur && <p className="error">{erreur}</p>}

      {!loading && !erreur && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Email</th>
                <th>Traitement</th>
                <th>Médicaments</th>
                <th>Date début</th>
                <th>Durée</th>
                <th>Statut</th>
              </tr>
            </thead>

            <tbody>
              {traitementsFiltres.map((t) => (
                <tr key={t._id}>
                  <td>
                    {t.patientId
                      ? `${t.patientId.nom} ${t.patientId.prenom}`
                      : "Patient inconnu"}
                  </td>

                  <td className="email-cell">
                    {t.patientId?.email || "-"}
                  </td>

                  <td>{t.nomTraitement}</td>

                  <td>
                    {t.medicaments?.length > 0
                      ? t.medicaments.map(m => (
                          <div key={m._id}>
                            <strong>{m.nom}</strong>
                            <br />
                            {m.dosage} - {m.frequence}
                          </div>
                        ))
                      : "-"}
                  </td>

                  <td>
                    {t.dateDebut
                      ? new Date(t.dateDebut).toLocaleDateString("fr-FR")
                      : "-"}
                  </td>

                  <td>{t.dureeJours} jours</td>

                  <td>
                    <span className={
                      t.statut === "En cours"
                        ? "status suivi"
                        : "status termine"
                    }>
                      {t.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {traitementsFiltres.length === 0 && (
            <p className="message">Aucun traitement trouvé.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Traitements;
