require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const Patient = require("../models/Patient");
const Traitement = require("../models/Traitement");
const Rendezvous = require("../models/Rendezvous");
const Mesure = require("../models/Mesure");
const Visite = require("../models/Visite");

const choisir = tableau =>
  tableau[Math.floor(Math.random() * tableau.length)];

const dateAleatoire = () => {
  const date = new Date(2024, 0, 1);
  date.setDate(date.getDate() + Math.floor(Math.random() * 365));
  return date;
};

async function genererDonnees() {
  try {
    await connectDB();

    const patients = await Patient.find().select("_id").limit(150);

    if (patients.length === 0) {
      console.log("Aucun patient trouvé.");
      return;
    }

    const nombre = 100;

    if (await Traitement.countDocuments() === 0) {
      const donnees = Array.from({ length: nombre }, () => ({
        patientId: choisir(patients)._id,
        nomTraitement: choisir([
          "Traitement médical",
          "Rééducation",
          "Soins post-opératoires"
        ]),
        description: "Suivi du patient à domicile",
        medicaments: [
          {
            nom: "Médicament A",
            dosage: "500 mg",
            frequence: "2 fois par jour"
          }
        ],
        dateDebut: dateAleatoire(),
        dureeJours: choisir([7, 10, 15, 30]),
        statut: choisir(["En cours", "Termine"])
      }));

      await Traitement.insertMany(donnees);
      console.log("100 traitements ajoutés.");
    }

    if (await Rendezvous.countDocuments() === 0) {
      const donnees = Array.from({ length: nombre }, () => ({
        patientId: choisir(patients)._id,
        medecin: choisir(["Dr Ali", "Dr Sami", "Dr Amira"]),
        specialite: choisir(["Cardiologie", "Généraliste", "Neurologie"]),
        dateRendezvous: dateAleatoire(),
        lieu: "Centre médical",
        motif: "Contrôle médical",
        statut: choisir(["Planifie", "Effectue", "Annule"])
      }));

      await Rendezvous.insertMany(donnees);
      console.log("100 rendez-vous ajoutés.");
    }

    if (await Mesure.countDocuments() === 0) {
      const donnees = Array.from({ length: nombre }, () => ({
        patientId: choisir(patients)._id,
        dateMesure: dateAleatoire(),
        temperature: 36 + Math.random() * 2,
        tension: "12/8",
        poids: 50 + Math.random() * 40,
        frequenceCardiaque: 60 + Math.floor(Math.random() * 40),
        observations: "Mesure effectuée à domicile"
      }));

      await Mesure.insertMany(donnees);
      console.log("100 mesures ajoutées.");
    }

    if (await Visite.countDocuments() === 0) {
      const donnees = Array.from({ length: nombre }, () => ({
        patientId: choisir(patients)._id,
        nomInfirmier: choisir(["Infirmier Ahmed", "Infirmière Sara"]),
        dateVisite: dateAleatoire(),
        typeVisite: choisir(["Controle", "Soin", "Suivi"]),
        dureeMinutes: choisir([20, 30, 45, 60]),
        observations: "Visite à domicile",
        statut: choisir(["Planifiee", "Effectuee", "Annulee"])
      }));

      await Visite.insertMany(donnees);
      console.log("100 visites ajoutées.");
    }

    console.log("Génération terminée !");
  } catch (error) {
    console.error("Erreur :", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

genererDonnees();
