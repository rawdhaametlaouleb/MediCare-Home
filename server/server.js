const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const patientRoutes = require("./routes/patientRoutes");
const rendezvousRoutes = require("./routes/rendezvousRoutes");
const traitementRoutes = require("./routes/traitementRoutes");
const mesureRoutes = require("./routes/mesureRoutes");
const demandeAideRoutes = require("./routes/demandeAideRoutes");
const medicamentRoutes = require("./routes/medicamentRoutes");
const materielRoutes = require("./routes/materielRoutes");
const demandeMaterielRoutes = require("./routes/demandeMaterielRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const {
  demarrerNotificationsAutomatiques
} = require("./controllers/notificationAutomatiqueController");
const {
  demarrerRappelsRendezVous
} = require("./controllers/rendezvousAutomatiqueController");
const app = express();

app.use(cors());
app.use(express.json());

// Route principale
app.get("/", (req, res) => {
  res.send("Bienvenue dans l'application Suivi Patient !");
});

// Routes
app.use("/api/patients", patientRoutes);
app.use("/api/rendezvous", rendezvousRoutes);
app.use("/api/traitements", traitementRoutes);
app.use("/api/mesures", mesureRoutes);
app.use("/api/demandes-aide", demandeAideRoutes);
app.use("/api/medicaments", medicamentRoutes);
app.use("/api/materiels", materielRoutes);
app.use("/api/demandes-materiel", demandeMaterielRoutes);
app.use("/api/notifications", notificationRoutes);
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);

  demarrerNotificationsAutomatiques();
  demarrerRappelsRendezVous();
});
};

startServer();
