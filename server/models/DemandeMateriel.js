const mongoose = require("mongoose");

const demandeMaterielSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },

    materielId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Materiel",
      required: true
    },

    dateDebut: {
      type: Date,
      required: true
    },

    dateFin: {
      type: Date
    },

    quantite: {
      type: Number,
      default: 1,
      min: 1
    },

    mode: {
      type: String,
      enum: ["Location", "Prêt"],
      default: "Location"
    },

    statut: {
      type: String,
      enum: ["En attente", "Acceptée", "Refusée", "Terminée"],
      default: "En attente"
    },

    description: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "DemandeMateriel",
  demandeMaterielSchema
);
