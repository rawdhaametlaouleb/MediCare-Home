const express = require("express");
const router = express.Router();

const {
  ajouterDemande,
  getDemandes,
  modifierStatut,
  supprimerDemande
} = require("../controllers/demandeAideController");

// Ajouter une demande
router.post("/", ajouterDemande);

// Afficher les demandes
router.get("/", getDemandes);

// Modifier le statut
router.put("/:id/statut", modifierStatut);

// Supprimer une demande
router.delete("/:id", supprimerDemande);

module.exports = router;
