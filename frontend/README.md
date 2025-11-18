# Plateforme de Gestion de Stages - Frontend

Application web moderne de gestion de stages développée avec React.js et TailwindCSS.

## 🚀 Fonctionnalités

### Authentification (F001, F002)
- **Inscription** : Interface complète avec validation des champs
  - Choix du type de compte (Étudiant / Entreprise)
  - Champs spécifiques selon le rôle
  - Validation email et mot de passe
- **Connexion** : Interface sécurisée avec gestion de session
  - Remember me
  - Redirection automatique selon le rôle

### Dashboard Entreprise
- **Vue d'ensemble** : Statistiques et activité récente
- **Gestion des offres** :
  - Liste de toutes les offres avec recherche et filtres
  - Création d'offres avec formulaire complet
  - Modification et suppression d'offres
  - Visualisation du nombre de candidatures par offre
- **Gestion des candidatures** :
  - Liste des candidatures avec filtres par statut
  - Visualisation des CVs et lettres de motivation
  - Actions : Accepter / Refuser
  - Statistiques des candidatures
- **Gestion des stages en cours** :
  - Liste des stagiaires actifs
  - Interface de messagerie en temps réel
  - Suivi de la progression

### Dashboard Étudiant
- **Vue d'ensemble** : Statistiques personnelles
- **Offres disponibles** :
  - Affichage de toutes les offres
  - Filtres par filière
  - Recherche par titre, entreprise ou ville
  - Popup de candidature avec :
    - Upload de CV (PDF)
    - Lettre de motivation
    - Validation des champs
- **Mes candidatures** :
  - Liste de toutes les candidatures envoyées
  - Filtres par statut (En attente / Accepté / Refusé)
  - Affichage des réponses des entreprises
  - Statistiques des candidatures
- **Mon stage** :
  - Interface de communication avec l'entreprise
  - Détails du stage en cours
  - Barre de progression
  - Informations de contact

### Dashboard Administrateur
- **Vue d'ensemble** : Statistiques globales de la plateforme
- **Gestion des utilisateurs** :
  - Liste complète avec filtres par rôle
  - Création de nouveaux utilisateurs
  - Modification des informations
  - Suppression d'utilisateurs
  - Tableau détaillé avec recherche
- **Gestion des offres** :
  - Vue d'ensemble de toutes les offres
  - Filtres par filière
  - Statistiques des candidatures
  - Suppression d'offres
- **Gestion des entreprises** :
  - Liste de toutes les entreprises
  - Informations de contact
  - Statistiques par entreprise
  - Supervision des activités

## 🎨 Design & UI/UX

- **Framework CSS** : TailwindCSS 3.3.6
- **Icônes** : Lucide React
- **Palette de couleurs** :
  - Primary: Bleu (#0ea5e9)
  - Accent: Violet (#d946ef)
  - Success: Vert
  - Warning: Jaune
  - Danger: Rouge
- **Typographie** : Inter (system font stack)
- **Composants** :
  - Cards avec shadow et hover effects
  - Boutons avec états (hover, disabled, loading)
  - Inputs avec icônes et validation
  - Modals responsives
  - Badges colorés par statut
  - Tables avec actions
- **Responsive** : Design adaptatif pour mobile, tablette et desktop
- **Animations** : Transitions fluides et loading spinners

## 📦 Technologies

- **React** 18.2.0
- **React Router DOM** 6.20.0
- **Axios** 1.6.2 pour les appels API
- **Vite** 5.0.8 comme bundler
- **TailwindCSS** 3.3.6
- **Lucide React** 0.294.0 pour les icônes

## 🛠️ Installation

1. **Installer les dépendances**
```bash
cd frontend
npm install
```

2. **Configuration**
Le proxy vers le backend est configuré dans `vite.config.js` :
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true
  }
}
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 📁 Structure du projet

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   ├── UsersManagement.jsx
│   │   │   ├── OffersManagement.jsx
│   │   │   └── EnterprisesManagement.jsx
│   │   ├── entreprise/
│   │   │   ├── OffersList.jsx
│   │   │   ├── CreateOffer.jsx
│   │   │   ├── ApplicationsManagement.jsx
│   │   │   └── InternshipsManagement.jsx
│   │   └── etudiant/
│   │       ├── AvailableOffers.jsx
│   │       ├── MyApplications.jsx
│   │       └── CurrentInternship.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── EntrepriseDashboard.jsx
│   │   ├── EtudiantDashboard.jsx
│   │   └── AdminDashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔐 Authentification & Routing

### Routes protégées
- `/entreprise/*` : Accessible uniquement aux entreprises
- `/etudiant/*` : Accessible uniquement aux étudiants
- `/admin/*` : Accessible uniquement aux administrateurs

### Context API
Le `AuthContext` gère :
- État de connexion
- Informations utilisateur
- Token JWT
- Fonctions login/logout/register

### Redirection automatique
Après connexion, redirection vers :
- `/entreprise` pour les entreprises
- `/etudiant` pour les étudiants
- `/admin` pour les administrateurs

## 🎯 Fonctionnalités clés

### Validation des formulaires
- Validation côté client
- Messages d'erreur clairs
- États de chargement
- Feedback visuel (success/error)

### Gestion des fichiers
- Upload de CV en format PDF
- Limite de taille : 5 MB
- Prévisualisation du nom de fichier

### Filtres et recherche
- Recherche en temps réel
- Filtres multiples
- Compteur de résultats
- Réinitialisation des filtres

### Interface de messagerie
- Messages en temps réel
- Distinction expéditeur/destinataire
- Horodatage
- Interface type chat

### Responsive design
- Navigation mobile avec sidebar
- Grilles adaptatives
- Formulaires optimisés mobile
- Modals scrollables

## 🔧 Build & Déploiement

### Build de production
```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`

### Prévisualisation du build
```bash
npm run preview
```

## 🌐 API Endpoints (à implémenter côté backend)

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription

### Entreprise
- `GET /api/entreprise/offres` - Liste des offres
- `POST /api/entreprise/offres` - Créer une offre
- `PUT /api/entreprise/offres/:id` - Modifier une offre
- `DELETE /api/entreprise/offres/:id` - Supprimer une offre
- `GET /api/entreprise/candidatures` - Liste des candidatures
- `PUT /api/entreprise/candidatures/:id` - Mettre à jour une candidature
- `GET /api/entreprise/stages` - Stages en cours
- `GET /api/entreprise/stages/:id/messages` - Messages
- `POST /api/entreprise/stages/:id/messages` - Envoyer un message

### Étudiant
- `GET /api/etudiant/offres` - Offres disponibles
- `POST /api/etudiant/candidatures` - Postuler
- `GET /api/etudiant/candidatures` - Mes candidatures
- `GET /api/etudiant/stage` - Mon stage actuel
- `GET /api/etudiant/stage/:id/messages` - Messages
- `POST /api/etudiant/stage/:id/messages` - Envoyer un message

### Admin
- `GET /api/admin/utilisateurs` - Liste des utilisateurs
- `POST /api/admin/utilisateurs` - Créer un utilisateur
- `PUT /api/admin/utilisateurs/:id` - Modifier un utilisateur
- `DELETE /api/admin/utilisateurs/:id` - Supprimer un utilisateur
- `GET /api/admin/offres` - Toutes les offres
- `DELETE /api/admin/offres/:id` - Supprimer une offre
- `GET /api/admin/entreprises` - Toutes les entreprises
- `DELETE /api/admin/entreprises/:id` - Supprimer une entreprise

## 📝 Notes importantes

1. **Données mockées** : Actuellement, l'application utilise des données mockées. Remplacez les appels `mockData` par les appels API réels.

2. **Token JWT** : Le token est stocké dans localStorage et ajouté automatiquement aux headers Axios.

3. **Gestion des erreurs** : Tous les appels API ont une gestion d'erreurs de base. Personnalisez selon vos besoins.

4. **Validation** : La validation côté client est implémentée. Assurez-vous d'avoir aussi une validation côté serveur.

5. **Sécurité** : N'oubliez pas d'implémenter :
   - CORS sur le backend
   - Rate limiting
   - Validation des tokens
   - Sanitization des inputs

## 🎨 Personnalisation

### Modifier les couleurs
Éditez `tailwind.config.js` :
```javascript
theme: {
  extend: {
    colors: {
      primary: { ... },
      accent: { ... }
    }
  }
}
```

### Ajouter des composants
Créez vos composants dans le dossier approprié selon le rôle utilisateur.

## 📄 Licence

Ce projet fait partie du cours d'Atelier 02 QL - Projet Plateforme de Stages.

## 👥 Support

Pour toute question ou problème, contactez l'équipe de développement.
