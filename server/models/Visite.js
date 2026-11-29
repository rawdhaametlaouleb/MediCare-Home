const mongoose = require("mongoose");

const visiteSchema = new mongoose.Schema({

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },

  nomInfirmier: {
    type: String,
    required: true
  },

  dateVisite: {
    type: Date,
    required: true
  },

  typeVisite: {
    type: String,
    enum: ["Controle", "Soin", "Suivi"],
    required: true
  },

  dureeMinutes: {
    type: Number,
    required: true
  },

  observations: {
    type: String
  },

  statut: {
    type: String,
    enum: ["Planifiee", "Effectuee", "Annulee"],
    default: "Planifiee"
  }

}, { timestamps: true });

module.exports = mongoose.model("Visite", visiteSchema);
