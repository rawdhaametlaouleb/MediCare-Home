const Materiel = require("../models/Materiel");

// Ajouter un matériel
exports.ajouterMateriel = async (req, res) => {
  try {
    const materiel = new Materiel(req.body);
    await materiel.save();

    res.status(201).json({
      message: "Matériel ajouté avec succès",
      materiel
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Afficher tous les matériels
exports.getMateriels = async (req, res) => {
  try {
    const materiels = await Materiel.find().sort({ createdAt: -1 });
    res.json(materiels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier un matériel
exports.modifierMateriel = async (req, res) => {
  try {
    const materiel = await Materiel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!materiel) {
      return res.status(404).json({ message: "Matériel introuvable" });
    }

    res.json(materiel);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer un matériel
exports.supprimerMateriel = async (req, res) => {
  try {
    const materiel = await Materiel.findByIdAndDelete(req.params.id);

    if (!materiel) {
      return res.status(404).json({ message: "Matériel introuvable" });
    }

    res.json({ message: "Matériel supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
