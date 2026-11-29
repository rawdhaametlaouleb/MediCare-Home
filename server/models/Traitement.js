const mongoose = require("mongoose");

const traitementSchema = new mongoose.Schema({

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },

  nomTraitement: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  medicaments: [
    {
      nom: String,
      dosage: String,
      frequence: String
    }
  ],

  dateDebut: {
    type: Date,
    required: true
  },

  dateFin: {
    type: Date
  },

  dureeJours: {
    type: Number,
    required: true
  },

  statut: {
    type: String,
    enum: ["En cours", "Termine"],
    default: "En cours"
  }

}, { timestamps: true });

module.exports = mongoose.model("Traitement", traitementSchema);
