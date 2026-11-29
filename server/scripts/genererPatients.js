require("dotenv").config();

const mongoose = require("mongoose");
const Patient = require("../models/Patient");

const genererPatients = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté");

    const nombreExistant = await Patient.countDocuments();

    const objectif = 10000;
    const restant = Math.max(0, objectif - nombreExistant);

    if (restant === 0) {
      console.log("Les 10000 patients existent déjà !");
      return;
    }

    const noms = [
      "Ben Ali", "Trabelsi", "Mansouri",
      "Gharbi", "Bouazizi", "Khalfallah",
      "Haddad", "Jaziri", "Saidi", "Amri"
    ];

    const prenoms = [
      "Ahmed", "Mohamed", "Youssef",
      "Amira", "Sarra", "Mariem",
      "Ines", "Fatma", "Ali", "Nour"
    ];

    const patients = [];

    for (let i = 0; i < restant; i++) {
      const nom = noms[i % noms.length];
      const prenom = prenoms[i % prenoms.length];

      const dateHospitalisation = new Date(
        2024,
        i % 12,
        (i % 28) + 1
      );

      const dateSortie = new Date(dateHospitalisation);
      dateSortie.setDate(dateSortie.getDate() + 5);

      patients.push({
        nom,
        prenom,
        email: `patient_${Date.now()}_${i}@gmail.com`,
        telephone: `20${String(i).padStart(6, "0")}`,
        dateNaissance: new Date(1980, i % 12, (i % 28) + 1),
        dateHospitalisation,
        dateSortie,
        statut: i % 2 === 0 ? "En suivi" : "Termine",
        contacts: [
          {
            nom: "Contact familial",
            telephone: "22123456",
            relation: "Famille"
          }
        ]
      });
    }

    // Insertion par lots de 1000
    for (let i = 0; i < patients.length; i += 1000) {
      await Patient.insertMany(patients.slice(i, i + 1000));
    }

    const total = await Patient.countDocuments();

    console.log(`${restant} patients ajoutés.`);
    console.log(`Total des patients : ${total}`);

  } catch (error) {
    console.error("Erreur :", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

genererPatients();
