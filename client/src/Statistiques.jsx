import { useEffect, useState } from "react";
import axios from "axios";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const API = "http://localhost:5000/api/patients";

const couleurs = ["#176b87", "#36a879"];

const nomsMois = [
  "Janvier", "Février", "Mars", "Avril",
  "Mai", "Juin", "Juillet", "Août",
  "Septembre", "Octobre", "Novembre", "Décembre"
];

function Statistiques() {
  const [statuts, setStatuts] = useState([]);
  const [mois, setMois] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const chargerStatistiques = async () => {
      try {
        const [resultatStatut, resultatMois] = await Promise.all([
          axios.get(`${API}/statistiques/statut`),
          axios.get(`${API}/statistiques/mois`)
        ]);

        setStatuts(
          resultatStatut.data.map(item => ({
            nom: item._id,
            nombre: item.nombrePatients
          }))
        );

        setMois(
          resultatMois.data.map(item => ({
            periode: `${nomsMois[item._id.mois - 1]} ${item._id.annee}`,
            nombre: item.nombrePatients
          }))
        );
      } catch (err) {
        setError("Impossible de charger les statistiques.");
      } finally {
        setLoading(false);
      }
    };

    chargerStatistiques();
  }, []);

  if (loading) {
    return <p className="message">Chargement des statistiques...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <section className="statistics-section">
      <div className="statistics-heading">
        <h2>Statistiques des patients</h2>
        <p>Analyse générale des données enregistrées.</p>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Patients par statut</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statuts}
                dataKey="nombre"
                nameKey="nom"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {statuts.map((item, index) => (
                  <Cell
                    key={item.nom}
                    fill={couleurs[index % couleurs.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Patients hospitalisés par mois</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mois}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="periode"
                angle={-35}
                textAnchor="end"
                height={75}
                interval={0}
                fontSize={11}
              />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="nombre"
                name="Nombre de patients"
                fill="#176b87"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default Statistiques;
