const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },

    titre: {
      type: String,
      required: true
    },

    message: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: [
        "Médicament",
        "Rendez-vous",
        "Famille",
        "Matériel",
        "Autre"
      ],
      default: "Autre"
    },

    dateNotification: {
      type: Date,
      default: Date.now
    },

    lue: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
