const DemandeAide = require("../models/DemandeAide");

// Ajouter une demande
exports.ajouterDemande = async (req, res) => {
  try {
    const demande = await DemandeAide.create(req.body);

    res.status(201).json({
      message: "Demande ajoutée avec succès",
      demande
    });
  } catch (error) {
    res.status(400).json({
      message: "Erreur lors de l'ajout",
      error: error.message
    });
  }
};

// Afficher toutes les demandes
exports.getDemandes = async (req, res) => {
  try {
    const demandes = await DemandeAide.find()
      .populate("patientId", "nom prenom email")
      .sort({ createdAt: -1 });

    res.json(demandes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Modifier le statut d'une demande
exports.modifierStatut = async (req, res) => {
  try {
    const demande = await DemandeAide.findByIdAndUpdate(
      req.params.id,
      { statut: req.body.statut },
      { new: true, runValidators: true }
    );

    if (!demande) {
      return res.status(404).json({ message: "Demande introuvable" });
    }

    res.json({
      message: "Statut modifié avec succès",
      demande
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Supprimer une demande
exports.supprimerDemande = async (req, res) => {
  try {
    const demande = await DemandeAide.findByIdAndDelete(req.params.id);

    if (!demande) {
      return res.status(404).json({ message: "Demande introuvable" });
    }

    res.json({ message: "Demande supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
