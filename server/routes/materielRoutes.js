const express = require("express");
const router = express.Router();

const {
  ajouterMateriel,
  getMateriels,
  modifierMateriel,
  supprimerMateriel
} = require("../controllers/materielController");

router.post("/", ajouterMateriel);
router.get("/", getMateriels);
router.put("/:id", modifierMateriel);
router.delete("/:id", supprimerMateriel);

module.exports = router;
