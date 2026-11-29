import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(true);

  const [form, setForm] = useState({
    patientId: "",
    titre: "",
    message: "",
    type: "Autre"
  });

  const chargerDonnees = async () => {
    try {
      const [resNotifications, resPatients] = await Promise.all([
        axios.get(`${API}/notifications`),
        axios.get(`${API}/patients`)
      ]);

      setNotifications(resNotifications.data);

      const listePatients = Array.isArray(resPatients.data)
        ? resPatients.data
        : resPatients.data.patients || [];

      setPatients(listePatients);
    } catch (error) {
      setErreur("Impossible de charger les notifications.");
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

  const ajouterNotification = async (e) => {
    e.preventDefault();
    setMessage("");
    setErreur("");

    try {
      await axios.post(`${API}/notifications`, form);

      setMessage("Notification ajoutée avec succès !");
      setForm({
        patientId: "",
        titre: "",
        message: "",
        type: "Autre"
      });

      await chargerDonnees();
    } catch (error) {
      setErreur(
        error.response?.data?.message ||
        "Erreur lors de l'ajout de la notification."
      );
    }
  };

  const marquerCommeLue = async (id) => {
    try {
      await axios.put(`${API}/notifications/${id}/lue`);
      await chargerDonnees();
    } catch (error) {
      setErreur("Impossible de modifier la notification.");
    }
  };

  const supprimerNotification = async (id) => {
    if (!window.confirm("Supprimer cette notification ?")) return;

    try {
      await axios.delete(`${API}/notifications/${id}`);
      setMessage("Notification supprimée.");
      await chargerDonnees();
    } catch (error) {
      setErreur("Impossible de supprimer la notification.");
    }
  };

  const nonLues = notifications.filter(n => !n.lue).length;
  const lues = notifications.filter(n => n.lue).length;

  return (
    <div className="patients-section">

      <div className="section-top">
        <div>
          <h2>Centre de notifications 🔔</h2>
          <p>Rappels et informations concernant les patients</p>
        </div>
      </div>

      {message && <div className="message">{message}</div>}
      {erreur && <div className="error">{erreur}</div>}

      <div className="stats">
        <div className="stat-card">
          <h3>Total notifications</h3>
          <strong>{notifications.length}</strong>
        </div>

        <div className="stat-card">
          <h3>Non lues</h3>
          <strong>{nonLues}</strong>
        </div>

        <div className="stat-card">
          <h3>Lues</h3>
          <strong>{lues}</strong>
        </div>
      </div>

      <div className="patient-form">
        <h3>Créer une notification</h3>

        <form onSubmit={ajouterNotification}>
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
                  {patient.prenom} {patient.nom}
                </option>
              ))}
            </select>

            <select
              name="type"
              value={form.type}
              onChange={changerForm}
            >
              <option value="Médicament">Médicament</option>
              <option value="Rendez-vous">Rendez-vous</option>
              <option value="Famille">Famille</option>
              <option value="Matériel">Matériel</option>
              <option value="Autre">Autre</option>
            </select>

            <input
              name="titre"
              placeholder="Titre de notification"
              value={form.titre}
              onChange={changerForm}
              required
            />

          </div>

          <textarea
            name="message"
            placeholder="Écrire le message..."
            value={form.message}
            onChange={changerForm}
            rows="3"
            required
          />

          <button type="submit">
            Ajouter notification
          </button>
        </form>
      </div>

      <div className="table-container">
        <h3>Historique des notifications</h3>

        {chargement ? (
          <p>Chargement...</p>
        ) : notifications.length === 0 ? (
          <p>Aucune notification pour le moment.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Notification</th>
                <th>Type</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {notifications.map(notification => (
                <tr key={notification._id}>
                  <td>
                    {notification.patientId
                      ? `${notification.patientId.prenom} ${notification.patientId.nom}`
                      : "Patient inconnu"}
                  </td>

                  <td>
                    <strong>{notification.titre}</strong>
                    <br />
                    {notification.message}
                  </td>

                  <td>{notification.type}</td>

                  <td>
                    {new Date(
                      notification.dateNotification
                    ).toLocaleString("fr-FR")}
                  </td>

                  <td>
                    <span className="status">
                      {notification.lue ? "Lue" : "Non lue"}
                    </span>
                  </td>

                  <td>
                    {!notification.lue && (
                      <button
                        type="button"
                        onClick={() => marquerCommeLue(notification._id)}
                      >
                        Marquer comme lue
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        supprimerNotification(notification._id)
                      }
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

export default Notifications;
