const mongoose = require("mongoose");

const mesureSchema = new mongoose.Schema({

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },

  dateMesure: {
    type: Date,
    required: true,
    default: Date.now
  },

  temperature: {
    type: Number
  },

  tension: {
    type: String
  },

  poids: {
    type: Number
  },

  frequenceCardiaque: {
    type: Number
  },

  observations: {
    type: String
  }

}, { timestamps: true });

module.exports = mongoose.model("Mesure", mesureSchema);
