const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },

  prenom: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  telephone: {
    type: String
  },

  dateNaissance: {
    type: Date
  },

  dateHospitalisation: {
    type: Date,
    required: true
  },

  dateSortie: {
    type: Date
  },

  montantPaye: {
    type: Number,
    min: 0,
    default: 0
  },

  statutPaiement: {
    type: String,
    enum: ["Non payé", "Partiellement payé", "Payé"],
    default: "Non payé"
  },

  statut: {
    type: String,
    enum: ["En suivi", "Termine"],
    default: "En suivi"
  },

  contacts: [
    {
      nom: String,
      telephone: String,
      relation: String
    }
  ]

}, { timestamps: true });

// Recherche textuelle
patientSchema.index({
  nom: "text",
  prenom: "text",
  email: "text"
});

module.exports = mongoose.model("Patient", patientSchema);
