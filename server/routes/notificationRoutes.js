const express = require("express");
const router = express.Router();

const {
  ajouterNotification,
  getNotifications,
  marquerCommeLue,
  supprimerNotification
} = require("../controllers/notificationController");

router.post("/", ajouterNotification);
router.get("/", getNotifications);
router.put("/:id/lue", marquerCommeLue);
router.delete("/:id", supprimerNotification);

module.exports = router;
