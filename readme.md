🔧 Brico Gombo — PWA
Application mobile-first PWA pour mettre en relation clients et artisans en Côte d'Ivoire.
📁 Structure des fichiers
```
brico-gombo/
├── index.html       ← Application principale (toute la logique)
├── manifest.json    ← Configuration PWA (icônes, nom, couleurs)
├── sw.js            ← Service Worker (cache, offline, push)
├── offline.html     ← Page affichée sans connexion
└── icons/           ← Icônes PWA (à générer)
    ├── icon-72.png
    ├── icon-96.png
    ├── icon-128.png
    ├── icon-144.png
    ├── icon-152.png
    ├── icon-192.png
    ├── icon-384.png
    └── icon-512.png
```
---
🚀 Mise en production
Étape 1 — Firebase
Aller sur Firebase Console
Créer un projet → "Brico Gombo"
Activer Authentication → Email/Mot de passe
Activer Firestore Database → Mode production
Copier la config dans `index.html` (section `firebaseConfig`)
Règles Firestore recommandées
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Utilisateurs : lecture/écriture propre compte
    match /users/{userId} {
      allow read:  if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    // Services : lecture publique, écriture authentifiée
    match /services/{serviceId} {
      allow read:  if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```
Étape 2 — Icônes
Générer les icônes depuis votre logo sur PWA Asset Generator
ou utiliser un fichier SVG source 512x512 et lancer :
```bash
npm install -g pwa-asset-generator
pwa-asset-generator logo.svg ./icons --background "#2D6A4F" --padding "15%"
```
Étape 3 — Hébergement Firebase
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Public directory: . (racine)
# Single-page app: Non
firebase deploy
```
URL finale : `https://votre-app.web.app`
Alternative — Netlify (drag & drop)
Glisser-déposer le dossier sur netlify.com/drop → déploiement en 30 secondes.
---
📱 Installation sur mobile
Android : Chrome → menu ⋮ → "Ajouter à l'écran d'accueil"
iOS     : Safari → partager → "Sur l'écran d'accueil"
Un bandeau d'installation s'affiche automatiquement sur Android.
---
🔮 Fonctionnalités futures
Fonctionnalité	Technologie suggérée
Chat en temps réel	Firestore onSnapshot
Géolocalisation	navigator.geolocation + Maps
Notifications push	Firebase Cloud Messaging
Système de notation	Firestore subcollection
Paiement mobile	CinetPay / Orange Money API
Photo de profil	Firebase Storage
---
🧪 Test local
```bash
# Python
python3 -m http.server 8080

# Node
npx serve .

# Puis ouvrir : http://localhost:8080
```
> ⚠️ Le Service Worker et le manifest nécessitent HTTPS en production.
> En local, `localhost` est considéré comme sécurisé par les navigateurs.