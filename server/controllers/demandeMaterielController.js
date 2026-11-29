const DemandeMateriel = require("../models/DemandeMateriel");

// Ajouter une demande
exports.ajouterDemandeMateriel = async (req, res) => {
  try {
    const demande = new DemandeMateriel(req.body);
    await demande.save();

    res.status(201).json({
      message: "Demande de matériel créée avec succès",
      demande
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Afficher toutes les demandes
exports.getDemandesMateriel = async (req, res) => {
  try {
    const demandes = await DemandeMateriel.find()
      .populate("patientId", "nom prenom email")
      .populate("materielId", "nom categorie prixLocation mode")
      .sort({ createdAt: -1 });

    res.json(demandes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier le statut d'une demande
exports.modifierStatutDemande = async (req, res) => {
  try {
    const { statut } = req.body;

    const demande = await DemandeMateriel.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true, runValidators: true }
    );

    if (!demande) {
      return res.status(404).json({ message: "Demande introuvable" });
    }

    res.json(demande);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer une demande
exports.supprimerDemandeMateriel = async (req, res) => {
  try {
    const demande = await DemandeMateriel.findByIdAndDelete(req.params.id);

    if (!demande) {
      return res.status(404).json({ message: "Demande introuvable" });
    }

    res.json({ message: "Demande supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
