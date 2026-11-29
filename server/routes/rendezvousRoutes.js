const express = require("express");
const router = express.Router();

const Rendezvous = require("../models/Rendezvous");

// Ajouter un rendez-vous
router.post("/", async (req, res) => {
  try {
    const nouveauRendezvous = await Rendezvous.create(req.body);

    const resultat = await Rendezvous.findById(nouveauRendezvous._id)
      .populate("patientId", "nom prenom email");

    res.status(201).json(resultat);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Afficher tous les rendez-vous
router.get("/", async (req, res) => {
  try {
    const rendezvous = await Rendezvous.find()
      .populate("patientId", "nom prenom email")
      .sort({ createdAt: -1 });

    res.json(rendezvous);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Modifier un rendez-vous
router.put("/:id", async (req, res) => {
  try {
    const rendezvous = await Rendezvous.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("patientId", "nom prenom email");

    if (!rendezvous) {
      return res.status(404).json({
        message: "Rendez-vous introuvable."
      });
    }

    res.json(rendezvous);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Supprimer un rendez-vous
router.delete("/:id", async (req, res) => {
  try {
    const rendezvous = await Rendezvous.findByIdAndDelete(req.params.id);

    if (!rendezvous) {
      return res.status(404).json({
        message: "Rendez-vous introuvable."
      });
    }

    res.json({ message: "Rendez-vous supprimé avec succès." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
