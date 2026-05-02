# 🚀 Firebase Brico Gombo — Guide de démarrage

## 📦 Fichiers créés

| Fichier | Description |
|---------|-------------|
| `.env.local` | Variables d'environnement Firebase (⚠️ **sécurisé**) |
| `.gitignore` | Fichiers à ignorer lors du commit |
| `firebase-config.js` | ✨ Initialisation Firebase |
| `firebase-utils.js` | 🛠️ Fonctions réutilisables (Auth, Firestore, Storage) |
| `main.js` | 📱 Application principale (exemple) |
| `FIREBASE-SETUP.md` | 📚 Documentation complète |
| `FIRESTORE-SCHEMA.md` | 📊 Structure de base de données recommandée |
| `FIREBASE-HTML-SETUP.html` | 🔗 Comment intégrer dans index.html |
| `FIREBASE-TEST-FORM.html` | 🧪 Formulaire de test complet |
| `IMPLEMENTATION-CHECKLIST.md` | ✅ Checklist d'implémentation |

---

## ⚡ Démarrage rapide (5 minutes)

### 1. Ajouter les scripts dans votre `index.html`

```html
<!-- Avant </body> -->

<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>

<!-- Configuration + Utils -->
<script type="module">
    // Initialiser Firebase avec vos credentials
    const firebaseConfig = {
        apiKey: "AIzaSyDcYeNymvdF6GElb-T3oJJw4gftKMAUfks",
        authDomain: "bricogombo.firebaseapp.com",
        projectId: "bricogombo",
        storageBucket: "bricogombo.firebasestorage.app",
        messagingSenderId: "270102415145",
        appId: "1:270102415145:web:5b7ce417ece3d729f91938",
        measurementId: "G-V1FCBZRKDX"
    };
    firebase.initializeApp(firebaseConfig);
</script>

<script type="module" src="./firebase-utils.js"></script>
<script type="module" src="./main.js"></script>
```

### 2. Tester dans votre navigateur

Ouvrir la **Console du navigateur** (F12) et tester :

```javascript
// Test 1 : Firebase chargé ?
firebase.firestore() // Doit afficher un object

// Test 2 : Authentification
firebase.auth().currentUser // null = pas connecté

// Test 3 : Firestore
firebase.firestore().collection('artisans') // Doit fonctionner
```

### 3. Utiliser dans votre code

```javascript
import { login, getCollection, addDocument } from './firebase-utils.js';

// Login
await login('user@example.com', 'password123');

// Récupérer les données
const artisans = await getCollection('artisans');
console.log('Artisans :', artisans);

// Ajouter une demande
const requestId = await addDocument('requests', {
    title: 'Installation électrique',
    specialty: 'électricien'
});
```

---

## 🔐 Sécurité IMPORTANTE

### ⚠️ Jamais commiter `.env.local`

```bash
# Vérifier que .gitignore existe et contient :
.env.local
.env*.local
```

### ✅ Utiliser toujours les variables d'environnement

```javascript
// ✅ BON
const config = {
    apiKey: process.env.VITE_FIREBASE_API_KEY
};

// ❌ MAUVAIS
const config = {
    apiKey: "AIzaSyDcYeNymvdF6GElb-T3oJJw4gftKMAUfks" // Exposé !
};
```

### 🛡️ Configurer les Security Rules

Aller dans [Firebase Console](https://console.firebase.google.com) → Firestore → Rules :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Authentifié → peut créer ses propres documents
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Tous → peuvent lire les artisans
    match /artisans/{artisanId} {
      allow read: if true;
      allow write: if request.auth.uid == resource.data.userId;
    }
  }
}
```

---

## 📋 Structure Firestore à créer

Dans [Firebase Console](https://console.firebase.google.com) :

1. **Firestore Database** → Créer une base de données
2. **Collection `users`** → Pour les profils utilisateurs
3. **Collection `artisans`** → Pour les profils artisans
4. **Collection `requests`** → Pour les demandes de service
5. **Collection `messages`** → Pour les conversations
6. **Collection `reviews`** → Pour les avis

Voir `FIRESTORE-SCHEMA.md` pour les détails de chaque collection.

---

## 🧪 Tester avec le formulaire

1. Copier le contenu de `FIREBASE-TEST-FORM.html` dans votre `index.html`
2. Ouvrir le navigateur
3. Tester : inscription → création de demande → voir les artisans

---

## 🎯 Fonctionnalités disponibles

### ✅ Authentification
```javascript
import { login, signup, logout, onAuthStateChanged } from './firebase-utils.js';

// Écouter les changements d'auth
onAuthStateChanged(user => {
    if (user) console.log('Connecté :', user.email);
});

// Login
await login('email@example.com', 'password');

// Logout
await logout();
```

### ✅ Lire les données
```javascript
import { getDocument, getCollection } from './firebase-utils.js';

// Un document
const artisan = await getDocument('artisans', 'doc-id');

// Collection avec filtre
const electricians = await getCollection('artisans', [
    { field: 'specialty', operator: '==', value: 'électricien' }
]);
```

### ✅ Écrire les données
```javascript
import { addDocument, updateDocument, deleteDocument } from './firebase-utils.js';

// Ajouter
const id = await addDocument('artisans', { name: 'Jean', specialty: 'plomberie' });

// Modifier
await updateDocument('artisans', id, { rating: 4.8 });

// Supprimer
await deleteDocument('artisans', id);
```

### ✅ Temps réel
```javascript
import { listenToCollection } from './firebase-utils.js';

// Écouter les changements en direct
listenToCollection('requests', [], data => {
    console.log('Demandes mises à jour :', data);
});
```

---

## 🐛 Troubleshooting rapide

| Problème | Solution |
|----------|----------|
| `Firebase is not defined` | Vérifier que les scripts `<script src="firebase..."></script>` sont dans `<head>` ou avant `</body>` |
| `Permission denied` on Firestore | Configurer les Security Rules dans Firebase Console |
| Données ne se chargent pas | Vérifier la console pour les erreurs Firebase |
| `.env` ne se charge pas | Utiliser `import.meta.env` (Vite) ou `process.env` (Node) |
| Service Worker bloque Firebase | Déjà configuré dans `app.js` - utilise "Network First" |

---

## 📚 Documentation de référence

- **Firebase Web** : https://firebase.google.com/docs/web/setup
- **Firestore** : https://firebase.google.com/docs/firestore
- **Security Rules** : https://firebase.google.com/docs/rules
- **Authentication** : https://firebase.google.com/docs/auth
- **Storage** : https://firebase.google.com/docs/storage

---

## 🎬 Prochaines étapes

1. ✅ Intégrer les scripts Firebase dans `index.html`
2. ✅ Tester avec le formulaire `FIREBASE-TEST-FORM.html`
3. ✅ Créer les collections Firestore
4. ✅ Configurer les Security Rules
5. ✅ Développer les pages d'authentification
6. ✅ Implémenter le listing des artisans
7. ✅ Ajouter la création de demandes
8. ✅ Déployer avec Firebase Hosting

---

## 💡 Les AI Tips

- Utilisez `listenToCollection()` pour les mises à jour en temps réel
- Toujours filtrer par `userId` dans les Security Rules
- Archiver les demandes au lieu de les supprimer
- Créer des indexes sur les champs courants pour les perfs
- Tester offline avec les paramètres du navigateur

---

**Besoin d'aide ?** Consulter les fichiers documentations :
- `FIREBASE-SETUP.md` — Documentation complète
- `FIRESTORE-SCHEMA.md` — Structure de données
- `IMPLEMENTATION-CHECKLIST.md` — Étapes à suivre

**Bonne chance avec votre application Brico Gombo ! 🏗️**
