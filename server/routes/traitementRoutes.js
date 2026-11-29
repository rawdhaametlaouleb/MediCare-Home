const express = require("express");
const router = express.Router();

const {
  getTraitements,
  ajouterTraitement,
  getTraitementById,
  modifierTraitement,
  supprimerTraitement
} = require("../controllers/traitementController");

router.post("/", ajouterTraitement);
router.get("/", getTraitements);
router.get("/:id", getTraitementById);
router.put("/:id", modifierTraitement);
router.delete("/:id", supprimerTraitement);

module.exports = router;
