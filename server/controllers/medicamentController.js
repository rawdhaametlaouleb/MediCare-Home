const Medicament = require("../models/Medicament");

// Ajouter un médicament
exports.ajouterMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.create(req.body);

    res.status(201).json({
      message: "Médicament ajouté avec succès",
      medicament
    });
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de l'ajout du médicament",
      error: error.message
    });
  }
};

// Afficher tous les médicaments
exports.getMedicaments = async (req, res) => {
  try {
    const medicaments = await Medicament.find()
      .populate("patientId", "nom prenom email")
      .sort({ createdAt: -1 });

    res.json(medicaments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Modifier un médicament
exports.modifierMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!medicament) {
      return res.status(404).json({
        message: "Médicament introuvable"
      });
    }

    res.json({
      message: "Médicament modifié avec succès",
      medicament
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Modifier le statut
exports.modifierStatutMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.findByIdAndUpdate(
      req.params.id,
      { statut: req.body.statut },
      { new: true, runValidators: true }
    );

    if (!medicament) {
      return res.status(404).json({
        message: "Médicament introuvable"
      });
    }

    res.json({
      message: "Statut modifié avec succès",
      medicament
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Supprimer un médicament
exports.supprimerMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.findByIdAndDelete(req.params.id);

    if (!medicament) {
      return res.status(404).json({
        message: "Médicament introuvable"
      });
    }

    res.json({
      message: "Médicament supprimé avec succès"
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
