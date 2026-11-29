import { useEffect, useState } from "react";
import axios from "axios";
import Statistiques from "./Statistiques";
import Traitements from "./Traitements";
import Rendezvous from "./Rendezvous";
import Mesures from "./Mesures";
import "./App.css";
import DemandesAide from "./DemandesAide";
import Medicaments from "./Medicaments";
import Materiels from "./Materiels";
import DemandesMateriel from "./DemandesMateriel";
import Notifications from "./Notifications";
const API = "http://localhost:5000/api/patients";
const PAGE_SIZE = 10;

const menu = [
  { id: "dashboard", icon: "🏠", label: "Tableau de bord" },
  { id: "patients", icon: "👥", label: "Patients" },
  { id: "statistiques", icon: "📊", label: "Statistiques" },
  { id: "traitements", icon: "💊", label: "Traitements" },
  { id: "rendezvous", icon: "📅", label: "Rendez-vous" },
  { id: "mesures", icon: "❤️", label: "Mesures médicales" },
  { id: "famille", icon: "👨‍👩‍👧‍👦", label: "Espace familial" },
  { id: "medicaments", icon: "💊", label: "Médicaments" },
  { id: "materiels", icon: "🩺", label: "Matériel médical" },
  { id: "demandesMateriel", icon: "📦", label: "Demandes matériel" },
  { id: "notifications", icon: "🔔", label: "Notifications" },
];

function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [activePage, setActivePage] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [patientModifie, setPatientModifie] = useState(null);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateHospitalisation: "",
    dateSortie: "",
    montantPaye: 0,
    statutPaiement: "Non payé",
    statut: "En suivi",
  });

  // Charger les patients
  const chargerPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.patients || [];

      setPatients(data);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les patients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerPatients();
  }, []);

  // Recherche des patients
  useEffect(() => {
    const rechercher = async () => {
      try {
        setError("");

        if (!search.trim()) {
          await chargerPatients();
          return;
        }

        setLoading(true);

        const response = await axios.get(
          `${API}/recherche?q=${encodeURIComponent(search)}`
        );

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.patients || [];

        setPatients(data);
        setPage(1);
      } catch (err) {
        console.error(err);
        setError("Erreur pendant la recherche.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(rechercher, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Changer les champs du formulaire
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((ancien) => ({
      ...ancien,
      [name]: value,
    }));
  };

  // Vider le formulaire
  const viderFormulaire = () => {
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      dateHospitalisation: "",
      dateSortie: "",
      montantPaye: 0,
      statutPaiement: "Non payé",
      statut: "En suivi",
    });

    setPatientModifie(null);
  };

  // Ajouter ou modifier un patient
  const enregistrerPatient = async (e) => {
    e.preventDefault();

    try {
      setError("");
      setMessage("");

      const donneesPatient = {
        ...formData,
        dateSortie: formData.dateSortie || null,
        montantPaye: Number(formData.montantPaye) || 0,
      };

      if (patientModifie) {
        await axios.put(
          `${API}/${patientModifie._id}`,
          donneesPatient
        );

        setMessage("Patient modifié avec succès !");
      } else {
        await axios.post(API, donneesPatient);

        setMessage("Patient ajouté avec succès !");
      }

      viderFormulaire();
      setSearch("");
      await chargerPatients();
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Une erreur est survenue pendant l'enregistrement."
      );
    }
  };

  // Préparer la modification
  const preparerModification = (patient) => {
    setPatientModifie(patient);

    setFormData({
      nom: patient.nom || "",
      prenom: patient.prenom || "",
      email: patient.email || "",
      telephone: patient.telephone || "",

      dateHospitalisation: patient.dateHospitalisation
        ? new Date(patient.dateHospitalisation)
            .toISOString()
            .split("T")[0]
        : "",

      dateSortie: patient.dateSortie
        ? new Date(patient.dateSortie)
            .toISOString()
            .split("T")[0]
        : "",

      montantPaye: patient.montantPaye ?? 0,
      statutPaiement: patient.statutPaiement || "Non payé",
      statut: patient.statut || "En suivi",
    });

    setMessage("");
    setError("");
    setActivePage("patients");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Supprimer un patient
  const supprimerPatient = async (id) => {
    const confirmation = window.confirm(
      "Voulez-vous vraiment supprimer ce patient ?"
    );

    if (!confirmation) return;

    try {
      await axios.delete(`${API}/${id}`);

      setMessage("Patient supprimé avec succès !");
      await chargerPatients();
    } catch (err) {
      console.error(err);
      setError("Impossible de supprimer ce patient.");
    }
  };

  // Navigation
  const changerPage = (id) => {
    setActivePage(id);
    setMessage("");
    setError("");
  };

  // Titre de la page
  const titrePage =
    menu.find((item) => item.id === activePage)?.label ||
    "Tableau de bord";

  // Statistiques des patients
  const totalPatients = patients.length;

  const patientsEnSuivi = patients.filter(
    (p) => p.statut === "En suivi"
  ).length;

  const patientsTermines = patients.filter(
    (p) => p.statut === "Termine"
  ).length;

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(patients.length / PAGE_SIZE)
  );

  const patientsAffiches = patients.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const formaterDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("fr-FR");
  };

  return (
    <div className="app-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="sidebar-brand">
          <div className="brand-icon">✚</div>

          <div>
            <h2>MediCare Home</h2>
            <span>Healthcare Platform</span>
          </div>
        </div>

        <div className="sidebar-label">
          MENU PRINCIPAL
        </div>

        <nav className="sidebar-nav">

          {menu.map((item) => (
            <button
              key={item.id}
              type="button"
              className={
                activePage === item.id
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => changerPage(item.id)}
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </button>
          ))}

          {/* Bouton retour au dashboard */}
          <button
            type="button"
            className="nav-item dashboard-back"
            onClick={() => changerPage("dashboard")}
          >
            <span className="nav-icon">←</span>
            <span>Retour au tableau de bord</span>
          </button>

        </nav>

        <div className="sidebar-footer">
          <div>🏥</div>
          <span>Suivi médical à domicile</span>
        </div>

      </aside>

      {/* CONTENU PRINCIPAL */}
      <div className="main-layout">

        {/* HEADER */}
        <header className="header">

          <div>
            <h2>{titrePage}</h2>
            <p>Bienvenue sur MediCare Home</p>
          </div>

          <div className="header-user">
            <div className="user-avatar">A</div>

            <div>
              <strong>Administrateur</strong>
              <span>Gestionnaire</span>
            </div>
          </div>

        </header>

        <main className="container">

          {/* MESSAGES */}
          {message && (
            <div className="message">
              {message}
            </div>
          )}

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          {/* DASHBOARD */}
          {activePage === "dashboard" && (
            <section>

              <div className="welcome">
                <div>
                  <h1>Bienvenue sur MediCare Home 👋</h1>

                  <p>
                    Gérez facilement le suivi médical
                    et les soins de vos patients à domicile.
                  </p>
                </div>

                <div className="welcome-icon">
                  🏥
                </div>
              </div>

              <div className="stats">

                <div className="stat-card">
                  <div className="stat-icon">👥</div>
                  <div>
                    <p>Total des patients</p>
                    <h2>{totalPatients.toLocaleString("fr-FR")}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">💚</div>
                  <div>
                    <p>Patients en suivi</p>
                    <h2>{patientsEnSuivi.toLocaleString("fr-FR")}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <div>
                    <p>Suivis terminés</p>
                    <h2>{patientsTermines.toLocaleString("fr-FR")}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">🖥️</div>
                  <div>
                    <p>État du système</p>
                    <h2>Actif</h2>
                  </div>
                </div>

              </div>

              <div className="patients-section">
                <div className="section-top">
                  <div>
                    <h2>Accès rapide</h2>
                    <p>
                      Accédez rapidement aux différentes fonctionnalités.
                    </p>
                  </div>
                </div>

                <div className="quick-access">

                  {menu
                    .filter((item) => item.id !== "dashboard")
                    .map((item) => (
                      <button
                        key={item.id}
                        className="quick-card"
                        onClick={() => changerPage(item.id)}
                      >
                        <span>{item.icon}</span>
                        <strong>{item.label}</strong>
                        <small>Accéder →</small>
                      </button>
                    ))}

                </div>
              </div>

            </section>
          )}

          {/* PAGE PATIENTS */}
          {activePage === "patients" && (
            <section className="patients-section">

              <div className="section-top">
                <div>
                  <h2>Gestion des patients</h2>
                  <p>
                    Ajouter, modifier, rechercher et gérer les patients.
                  </p>
                </div>

                <div className="section-count">
                  {totalPatients.toLocaleString("fr-FR")} patients
                </div>
              </div>

              {/* FORMULAIRE */}
              <form
                className="patient-form"
                onSubmit={enregistrerPatient}
              >

                <h3>
                  {patientModifie
                    ? "✏️ Modifier un patient"
                    : "➕ Ajouter un patient"}
                </h3>

                <div className="form-grid">

                  <div>
                    <label>Nom</label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      placeholder="Nom du patient"
                      required
                    />
                  </div>

                  <div>
                    <label>Prénom</label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      placeholder="Prénom du patient"
                      required
                    />
                  </div>

                  <div>
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="exemple@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label>Téléphone</label>
                    <input
                      type="text"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="Numéro de téléphone"
                    />
                  </div>

                  <div>
                    <label>Date d'hospitalisation</label>
                    <input
                      type="date"
                      name="dateHospitalisation"
                      value={formData.dateHospitalisation}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label>Date de sortie de l'hôpital</label>
                    <input
                      type="date"
                      name="dateSortie"
                      value={formData.dateSortie}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label>Montant payé (DT)</label>
                    <input
                      type="number"
                      name="montantPaye"
                      value={formData.montantPaye}
                      onChange={handleChange}
                      placeholder="Exemple : 250"
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div>
                    <label>Statut du paiement</label>
                    <select
                      name="statutPaiement"
                      value={formData.statutPaiement}
                      onChange={handleChange}
                    >
                      <option value="Non payé">Non payé</option>
                      <option value="Partiellement payé">
                        Partiellement payé
                      </option>
                      <option value="Payé">Payé</option>
                    </select>
                  </div>

                  <div>
                    <label>Statut du patient</label>
                    <select
                      name="statut"
                      value={formData.statut}
                      onChange={handleChange}
                    >
                      <option value="En suivi">En suivi</option>
                      <option value="Termine">Terminé</option>
                    </select>
                  </div>

                </div>

                <div className="form-actions">

                  <button type="submit" className="btn-primary">
                    {patientModifie
                      ? "Enregistrer les modifications"
                      : "Ajouter le patient"}
                  </button>

                  {patientModifie && (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={viderFormulaire}
                    >
                      Annuler
                    </button>
                  )}

                </div>

              </form>

              {/* LISTE DES PATIENTS */}
              <div className="section-top patients-list-top">
                <div>
                  <h2>Liste des patients</h2>
                  <p>
                    Consultez les informations des patients.
                  </p>
                </div>

                <input
                  className="search-input"
                  type="search"
                  placeholder="🔍 Rechercher un patient..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {loading ? (
                <p className="message">
                  Chargement des patients...
                </p>
              ) : (
                <div className="table-container">

                  <table>
                    <thead>
                      <tr>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Email</th>
                        <th>Téléphone</th>
                        <th>Date hospitalisation</th>
                        <th>Date sortie</th>
                        <th>Montant payé</th>
                        <th>Statut paiement</th>
                        <th>Statut patient</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>

                      {patientsAffiches.length === 0 ? (
                        <tr>
                          <td colSpan="10" className="empty-row">
                            Aucun patient trouvé.
                          </td>
                        </tr>
                      ) : (
                        patientsAffiches.map((patient) => (
                          <tr key={patient._id}>

                            <td>{patient.nom}</td>
                            <td>{patient.prenom}</td>

                            <td className="email-cell">
                              {patient.email}
                            </td>

                            <td>{patient.telephone || "-"}</td>

                            <td>
                              {formaterDate(patient.dateHospitalisation)}
                            </td>

                            <td>
                              {formaterDate(patient.dateSortie)}
                            </td>

                            <td>
                              {Number(patient.montantPaye || 0).toFixed(2)} DT
                            </td>

                            <td>
                              <span className="status">
                                {patient.statutPaiement || "Non payé"}
                              </span>
                            </td>

                            <td>
                              <span
                                className={
                                  patient.statut === "En suivi"
                                    ? "status active-status"
                                    : "status completed-status"
                                }
                              >
                                {patient.statut}
                              </span>
                            </td>

                            <td>
                              <div className="table-actions">

                                <button
                                  type="button"
                                  className="btn-edit"
                                  onClick={() =>
                                    preparerModification(patient)
                                  }
                                >
                                  Modifier
                                </button>

                                <button
                                  type="button"
                                  className="btn-delete"
                                  onClick={() =>
                                    supprimerPatient(patient._id)
                                  }
                                >
                                  Supprimer
                                </button>

                              </div>
                            </td>

                          </tr>
                        ))
                      )}

                    </tbody>
                  </table>

                </div>
              )}

              {/* PAGINATION */}
              {!loading && patients.length > 0 && (
                <div className="pagination">

                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                  >
                    ← Précédent
                  </button>

                  <span>
                    Page {page} / {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Suivant →
                  </button>

                </div>
              )}

            </section>
          )}

          {/* AUTRES PAGES */}
          {activePage === "statistiques" && <Statistiques />}

          {activePage === "traitements" && <Traitements />}

          {activePage === "rendezvous" && <Rendezvous />}

          {activePage === "mesures" && <Mesures />}
          {activePage === "famille" && <DemandesAide />}
          {activePage === "medicaments" && <Medicaments />}
          {activePage === "materiels" && <Materiels />}
          {activePage === "demandesMateriel" && <DemandesMateriel />}
          {activePage === "notifications" && <Notifications />}
        </main>
      </div>
    </div>
  );
}

export default App;
