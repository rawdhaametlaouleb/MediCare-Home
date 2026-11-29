const mongoose = require("mongoose");

const demandeAideSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },

    nomFamille: {
      type: String,
      required: true
    },

    telephone: {
      type: String,
      required: true
    },

    typeAide: {
      type: String,
      enum: [
        "Remplacement visite",
        "Infirmier à domicile",
        "Aide quotidienne",
        "Autre"
      ],
      required: true
    },

    dateDemande: {
      type: Date,
      required: true
    },

    heureDemande: {
      type: String
    },

    description: {
      type: String
    },

    statut: {
      type: String,
      enum: ["En attente", "Acceptée", "Infirmier affecté", "Terminée"],
      default: "En attente"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("DemandeAide", demandeAideSchema);
