const express = require("express");
const router = express.Router();

const {
  ajouterPatient,
  getPatients,
  getPatientById,
  modifierPatient,
  supprimerPatient,
  rechercherPatients,
  statistiquesStatut,
  statistiquesMois
} = require("../controllers/patientController");

// Recherche et statistiques
router.get("/recherche", rechercherPatients);
router.get("/statistiques/statut", statistiquesStatut);
router.get("/statistiques/mois", statistiquesMois);

// CRUD patients
router.post("/", ajouterPatient);
router.get("/", getPatients);
router.get("/:id", getPatientById);
router.put("/:id", modifierPatient);
router.delete("/:id", supprimerPatient);

module.exports = router;
