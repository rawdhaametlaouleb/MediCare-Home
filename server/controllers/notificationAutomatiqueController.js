const cron = require("node-cron");
const Medicament = require("../models/Medicament");
const Notification = require("../models/Notification");

const verifierHorairesMedicaments = async () => {
  try {
    const maintenant = new Date();

    const heureActuelle = maintenant.toTimeString().slice(0, 5);

    const debutJournee = new Date(maintenant);
    debutJournee.setHours(0, 0, 0, 0);

    const finJournee = new Date(maintenant);
    finJournee.setHours(23, 59, 59, 999);

    const medicaments = await Medicament.find({
      horaires: heureActuelle,
      dateDebut: { $lte: maintenant },
      $or: [
        { dateFin: null },
        { dateFin: { $exists: false } },
        { dateFin: { $gte: maintenant } }
      ]
    });

    for (const medicament of medicaments) {
      const titre = `Rappel médicament : ${medicament.nomMedicament} (${heureActuelle})`;

      // Vérifier si une notification existe déjà aujourd'hui
      const notificationExiste = await Notification.findOne({
        patientId: medicament.patientId,
        titre: titre,
        type: "Médicament",
        dateNotification: {
          $gte: debutJournee,
          $lte: finJournee
        }
      });

      if (!notificationExiste) {
        await Notification.create({
          patientId: medicament.patientId,
          titre: titre,
          message: `C'est l'heure de prendre votre médicament ${medicament.nomMedicament}. Dosage : ${medicament.dosage}`,
          type: "Médicament",
          dateNotification: maintenant,
          lue: false
        });

        console.log(`Notification créée : ${medicament.nomMedicament}`);
      }
    }
  } catch (error) {
    console.error("Erreur notification automatique :", error);
  }
};

// Vérification chaque minute
const demarrerNotificationsAutomatiques = () => {
  cron.schedule("* * * * *", () => {
    verifierHorairesMedicaments();
  });

  console.log("Notifications automatiques des médicaments activées.");
};

module.exports = { demarrerNotificationsAutomatiques };
