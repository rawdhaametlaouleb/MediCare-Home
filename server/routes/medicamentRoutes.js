const express = require("express");
const router = express.Router();

const {
  ajouterMedicament,
  getMedicaments,
  modifierMedicament,
  modifierStatutMedicament,
  supprimerMedicament
} = require("../controllers/medicamentController");

// Ajouter un médicament
router.post("/", ajouterMedicament);

// Afficher tous les médicaments
router.get("/", getMedicaments);

// Modifier un médicament
router.put("/:id", modifierMedicament);

// Modifier le statut
router.put("/:id/statut", modifierStatutMedicament);

// Supprimer un médicament
router.delete("/:id", supprimerMedicament);

module.exports = router;
