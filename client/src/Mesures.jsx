import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/mesures";

function Mesures() {
  const [mesures, setMesures] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    const chargerMesures = async () => {
      try {
        const response = await axios.get(API);
        setMesures(response.data);
      } catch (error) {
        setErreur("Impossible de charger les mesures.");
      } finally {
        setLoading(false);
      }
    };

    chargerMesures();
  }, []);

  const mesuresFiltrees = mesures.filter((m) => {
    const nomPatient =
      `${m.patientId?.nom || ""} ${m.patientId?.prenom || ""}`;

    return (
      nomPatient.toLowerCase().includes(recherche.toLowerCase()) ||
      (m.patientId?.email || "").toLowerCase().includes(recherche.toLowerCase())
    );
  });

  const moyenne = (champ) => {
    const valeurs = mesures
      .map(m => Number(m[champ]))
      .filter(v => Number.isFinite(v));

    if (valeurs.length === 0) return "-";

    return (
      valeurs.reduce((total, valeur) => total + valeur, 0) /
      valeurs.length
    ).toFixed(1);
  };

  return (
    <section className="patients-section">
      <div className="section-top">
        <div>
          <h2>Suivi des mesures médicales</h2>
          <p>Surveillance de l'état de santé des patients à domicile.</p>
        </div>

        <input
          type="text"
          placeholder="Rechercher un patient..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Total des mesures</span>
          <strong>{mesures.length}</strong>
        </div>

        <div className="stat-card">
          <span>Température moyenne</span>
          <strong>{moyenne("temperature")} °C</strong>
        </div>

        <div className="stat-card">
          <span>Poids moyen</span>
          <strong>{moyenne("poids")} kg</strong>
        </div>

        <div className="stat-card">
          <span>Fréquence cardiaque moyenne</span>
          <strong>{moyenne("frequenceCardiaque")} bpm</strong>
        </div>
      </div>

      {loading && <p className="message">Chargement des mesures...</p>}
      {erreur && <p className="error">{erreur}</p>}

      {!loading && !erreur && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Email</th>
                <th>Date</th>
                <th>Température</th>
                <th>Tension</th>
                <th>Poids</th>
                <th>Fréquence cardiaque</th>
                <th>Observations</th>
              </tr>
            </thead>

            <tbody>
              {mesuresFiltrees.map((m) => (
                <tr key={m._id}>
                  <td>
                    {m.patientId
                      ? `${m.patientId.nom} ${m.patientId.prenom}`
                      : "Patient inconnu"}
                  </td>

                  <td className="email-cell">
                    {m.patientId?.email || "-"}
                  </td>

                  <td>
                    {m.dateMesure
                      ? new Date(m.dateMesure).toLocaleDateString("fr-FR")
                      : "-"}
                  </td>

                  <td>
                    {m.temperature != null
                      ? `${Number(m.temperature).toFixed(1)} °C`
                      : "-"}
                  </td>

                  <td>{m.tension || "-"}</td>

                  <td>
                    {m.poids != null
                      ? `${Number(m.poids).toFixed(1)} kg`
                      : "-"}
                  </td>

                  <td>
                    {m.frequenceCardiaque != null
                      ? `${m.frequenceCardiaque} bpm`
                      : "-"}
                  </td>

                  <td>{m.observations || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {mesuresFiltrees.length === 0 && (
            <p className="message">Aucune mesure trouvée.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Mesures;
