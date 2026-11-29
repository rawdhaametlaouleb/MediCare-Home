const mongoose = require("mongoose");

const medicamentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },

    nomMedicament: {
      type: String,
      required: true
    },

    dosage: {
      type: String,
      required: true
    },

    frequence: {
      type: String,
      enum: [
        "Une fois par jour",
        "Deux fois par jour",
        "Trois fois par jour",
        "Quatre fois par jour",
        "Selon prescription"
      ],
      required: true
    },

    horaires: [{
      type: String
    }],

    dateDebut: {
      type: Date,
      required: true
    },

    dateFin: {
      type: Date
    },

    statut: {
      type: String,
      enum: ["En attente", "Pris", "Oublié"],
      default: "En attente"
    },

    instructions: {
      type: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicament", medicamentSchema);
