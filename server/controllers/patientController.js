const Patient = require("../models/Patient");

// 1. Ajouter un patient
exports.ajouterPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 2. Afficher tous les patients
exports.getPatients = async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Afficher un patient par ID
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }

    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: "ID invalide" });
  }
};

// 4. Modifier un patient
exports.modifierPatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }

    res.json(patient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 5. Supprimer un patient
exports.supprimerPatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }

    res.json({ message: "Patient supprimé avec succès" });
  } catch (error) {
    res.status(400).json({ message: "ID invalide" });
  }
};

// 6. Recherche textuelle
exports.rechercherPatients = async (req, res) => {
  try {
    const mot = req.query.q;

    if (!mot) {
      return res.status(400).json({
        message: "Veuillez saisir un mot à rechercher"
      });
    }

    const patients = await Patient.find({
      $text: { $search: mot }
    });

    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 7. Statistiques par statut
exports.statistiquesStatut = async (req, res) => {
  try {
    const resultat = await Patient.aggregate([
      {
        $group: {
          _id: "$statut",
          nombrePatients: { $sum: 1 }
        }
      },
      {
        $sort: { nombrePatients: -1 }
      }
    ]);

    res.json(resultat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 8. Statistiques par année et mois
exports.statistiquesMois = async (req, res) => {
  try {
    const resultat = await Patient.aggregate([
      {
        $group: {
          _id: {
            annee: { $year: "$dateHospitalisation" },
            mois: { $month: "$dateHospitalisation" }
          },
          nombrePatients: { $sum: 1 }
        }
      },
      {
        $sort: {
          "_id.annee": 1,
          "_id.mois": 1
        }
      }
    ]);

    res.json(resultat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
