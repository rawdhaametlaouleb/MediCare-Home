const express = require("express");
const router = express.Router();

const {
  ajouterDemandeMateriel,
  getDemandesMateriel,
  modifierStatutDemande,
  supprimerDemandeMateriel
} = require("../controllers/demandeMaterielController");

router.post("/", ajouterDemandeMateriel);
router.get("/", getDemandesMateriel);
router.put("/:id/statut", modifierStatutDemande);
router.delete("/:id", supprimerDemandeMateriel);

module.exports = router;
