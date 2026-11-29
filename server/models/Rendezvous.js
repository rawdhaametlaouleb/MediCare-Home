const mongoose = require("mongoose");

const rendezvousSchema = new mongoose.Schema({

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },

  medecin: {
    type: String,
    required: true
  },

  specialite: {
    type: String
  },

  dateRendezvous: {
    type: Date,
    required: true
  },

  lieu: {
    type: String
  },

  motif: {
    type: String
  },

  statut: {
    type: String,
    enum: ["Planifie", "Effectue", "Annule"],
    default: "Planifie"
  }

}, { timestamps: true });

module.exports = mongoose.model("Rendezvous", rendezvousSchema);
