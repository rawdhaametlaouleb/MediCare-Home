const mongoose = require("mongoose");

const materielSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },

    categorie: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    prixLocation: {
      type: Number,
      default: 0,
      min: 0
    },

    disponibilite: {
      type: String,
      enum: ["Disponible", "Indisponible"],
      default: "Disponible"
    },

    mode: {
      type: String,
      enum: ["Location", "Prêt"],
      default: "Location"
    },

    image: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Materiel", materielSchema);
