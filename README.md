# MediCare Home – Suivi des patients à domicile

## 1. Présentation du projet

MediCare Home est une application web dédiée au suivi des patients à domicile après leur hospitalisation. Elle permet de gérer les patients, les traitements, les rendez-vous, les mesures médicales, les médicaments, le matériel médical, les demandes d'aide et les notifications.

## 2. Technologies utilisées

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Node-cron

### Frontend
- React.js
- JavaScript
- HTML et CSS
- Axios
- Recharts
- Vite

## 3. Structure du projet

Suivi_patient mongo/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

## 4. Installation et lancement

### Prérequis
- Node.js et npm
- MongoDB
- Visual Studio Code

### Configuration du Backend

Ouvrir un terminal et exécuter :

cd server
npm install

Créer un fichier `.env` dans le dossier `server` :

env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/suivi_patient


Lancer le serveur :

bash
node server.js


Le serveur fonctionne sur le port 5000.

### Configuration du Frontend

Ouvrir un deuxième terminal :

bash
cd client
npm install
npm run dev


Ouvrir ensuite l'adresse :

http://localhost:5173/


## 5. Génération des données

Pour générer les 10 000 patients dans la collection principale :

bash
cd server
node scripts/genererPatients.js


Le script vérifie le nombre de patients existants avant d'ajouter les documents manquants.

## 6. Principales routes API

Toutes les routes API utilisent le préfixe `/api`.

| Méthode | Route | Description 
| POST | `/patients` | Ajouter un patient |
| GET | `/patients` | Afficher les patients |
| GET | `/patients/:id` | Consulter un patient |
| PUT | `/patients/:id` | Modifier un patient |
| DELETE | `/patients/:id` | Supprimer un patient |
| GET | `/patients/recherche?q=` | Rechercher des patients |
| GET | `/patients/statistiques/statut` | Statistiques par statut |
| GET | `/patients/statistiques/mois` | Statistiques par année et mois |
| GET / POST / PUT / DELETE | `/rendezvous` | Gestion des rendez-vous |
| GET / POST / PUT / DELETE | `/traitements` | Gestion des traitements |
| GET | `/mesures` | Afficher les mesures médicales |
| GET / POST / PUT / DELETE | `/demandes-aide` | Gestion des demandes d'aide |
| GET / POST / PUT / DELETE | `/medicaments` | Gestion des médicaments |
| GET / POST / PUT / DELETE | `/materiels` | Gestion du matériel médical |
| GET / POST / PUT / DELETE | `/demandes-materiel` | Gestion des demandes de matériel |
| GET / POST / PUT / DELETE | `/notifications` | Gestion des notifications |

Les opérations PUT sur les demandes d'aide, les demandes de matériel et les notifications utilisent respectivement les chemins `/statut`, `/statut` et `/lue`.

## 7. Fonctionnalités principales

- Gestion des patients (CRUD et recherche).
- Gestion des traitements et des rendez-vous.
- Suivi des mesures médicales.
- Gestion des médicaments et des rappels automatiques.
- Coordination familiale et demandes d'aide à domicile.
- Gestion du matériel médical et des demandes.
- Gestion des notifications.
- Affichage des statistiques sous forme de graphiques.

## 8. Auteur

Projet réalisé dans le cadre du mini-projet MERN – MongoDB.