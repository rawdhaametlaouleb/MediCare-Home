const Notification = require("../models/Notification");

// Ajouter une notification
exports.ajouterNotification = async (req, res) => {
  try {
    const notification = new Notification(req.body);
    await notification.save();

    res.status(201).json({
      message: "Notification ajoutée avec succès",
      notification
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Afficher les notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate("patientId", "nom prenom")
      .sort({ dateNotification: -1 });

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Marquer comme lue
exports.marquerCommeLue = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { lue: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ message: "Notification introuvable" });
    }

    res.json(notification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Supprimer une notification
exports.supprimerNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: "Notification introuvable" });
    }

    res.json({ message: "Notification supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
