const cron = require("node-cron");
const Rendezvous = require("../models/Rendezvous");
const Notification = require("../models/Notification");

const verifierRendezVous = async () => {
  try {
    const maintenant = new Date();

    // Nlawjou 3la rendez-vous elli ba9ilou 24h
    const debut = new Date(maintenant.getTime() + 24 * 60 * 60 * 1000);
    debut.setSeconds(0, 0);

    const fin = new Date(debut.getTime() + 60 * 1000);

    const rendezvous = await Rendezvous.find({
      dateRendezvous: {
        $gte: debut,
        $lt: fin
      }
    });

    for (const rdv of rendezvous) {
      const titre = `Rappel rendez-vous : ${rdv._id}`;

      const notificationExiste = await Notification.findOne({
        patientId: rdv.patientId,
        titre: titre,
        type: "Rendez-vous"
      });

      if (!notificationExiste) {
        await Notification.create({
          patientId: rdv.patientId,
          titre: titre,
          message: `Rappel : vous avez un rendez-vous avec ${rdv.medecin || "votre médecin"} dans 24 heures.`,
          type: "Rendez-vous",
          dateNotification: maintenant,
          lue: false
        });

        console.log("Rappel rendez-vous créé :", rdv._id);
      }
    }
  } catch (error) {
    console.error("Erreur rappel rendez-vous :", error);
  }
};

const demarrerRappelsRendezVous = () => {
  cron.schedule("* * * * *", () => {
    verifierRendezVous();
  });

  console.log("Rappels automatiques des rendez-vous activés.");
};

module.exports = { demarrerRappelsRendezVous };
