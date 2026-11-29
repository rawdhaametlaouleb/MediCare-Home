const express = require("express");
const router = express.Router();

const Mesure = require("../models/Mesure");

// Afficher toutes les mesures
router.get("/", async (req, res) => {
  try {
    const mesures = await Mesure.find()
      .populate("patientId", "nom prenom email")
      .sort({ dateMesure: -1 });

    res.json(mesures);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
