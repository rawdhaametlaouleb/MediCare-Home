const Traitement = require("../models/Traitement");

// Afficher tous les traitements
exports.getTraitements = async (req, res) => {
  try {
    const traitements = await Traitement.find()
      .populate("patientId", "nom prenom email")
      .sort({ createdAt: -1 });

    res.json(traitements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ajouter un traitement
exports.ajouterTraitement = async (req, res) => {
  try {
    const traitement = await Traitement.create(req.body);
    res.status(201).json(traitement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Afficher un traitement par ID
exports.getTraitementById = async (req, res) => {
  try {
    const traitement = await Traitement.findById(req.params.id)
      .populate("patientId", "nom prenom email");

    if (!traitement) {
      return res.status(404).json({
        message: "Traitement introuvable"
      });
    }

    res.json(traitement);
  } catch (error) {
    res.status(400).json({ message: "ID invalide" });
  }
};

// Modifier un traitement
exports.modifierTraitement = async (req, res) => {
  try {
    const traitement = await Traitement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!traitement) {
      return res.status(404).json({
        message: "Traitement introuvable"
      });
    }

    res.json(traitement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer un traitement
exports.supprimerTraitement = async (req, res) => {
  try {
    const traitement = await Traitement.findByIdAndDelete(req.params.id);

    if (!traitement) {
      return res.status(404).json({
        message: "Traitement introuvable"
      });
    }

    res.json({ message: "Traitement supprimé avec succès" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
