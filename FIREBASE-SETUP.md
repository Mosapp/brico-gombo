# 🔥 Intégration Firebase — Brico Gombo

## Vue d'ensemble

Cette structure utilise Firebase pour :
- ✅ **Authentification** : Inscription/connexion des utilisateurs
- ✅ **Firestore** : Base de données temps réel
- ✅ **Storage** : Stockage des images (photos d'artisans, portfolios)
- ✅ **Cloud Messaging** : Notifications push

---

## 📋 Fichiers de configuration

### `.env.local` 
Contient vos credentials Firebase (⚠️ **Ne jamais commiter**)
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
```

### `firebase-config.js`
Initialise Firebase et exporte les services :
```javascript
import { auth, db, storage } from './firebase-config.js';
```

### `firebase-utils.js`
Fonctions réutilisables pour :
- Authentification : `login()`, `signup()`, `logout()`
- Firestore : `getDocument()`, `getCollection()`, `addDocument()`, `updateDocument()`
- Temps réel : `listenToDocument()`, `listenToCollection()`

### `main.js`
Application principale - exemple d'utilisation

---

## 🚀 Utilisation

### Authentification

```javascript
import { login, logout, onAuthStateChanged } from './firebase-utils.js';

// Écouter les changements d'authentification
onAuthStateChanged(user => {
    if (user) {
        console.log('Connecté :', user.email);
    } else {
        console.log('Déconnecté');
    }
});

// Login
await login('email@example.com', 'password123');

// Logout
await logout();
```

### Lire depuis Firestore

```javascript
import { getDocument, getCollection } from './firebase-utils.js';

// Lire un document
const artisan = await getDocument('artisans', 'doc-id');

// Lire une collection complète
const allArtisans = await getCollection('artisans');

// Lire avec filtre
const electricians = await getCollection('artisans', [
    { field: 'specialty', operator: '==', value: 'électricien' }
]);
```

### Écrire dans Firestore

```javascript
import { addDocument, updateDocument, deleteDocument } from './firebase-utils.js';

// Ajouter un document
const artisanId = await addDocument('artisans', {
    name: 'Jean Dupont',
    specialty: 'Plomberie',
    city: 'Abidjan',
    rating: 4.5
});

// Mettre à jour
await updateDocument('artisans', artisanId, {
    rating: 4.8
});

// Supprimer
await deleteDocument('artisans', artisanId);
```

### Temps réel (Live subscription)

```javascript
import { listenToDocument, listenToCollection } from './firebase-utils.js';

// Écouter un document
listenToDocument('artisans', 'doc-id', data => {
    console.log('Document mis à jour :', data);
});

// Écouter une collection
listenToCollection('artisans', [], data => {
    console.log('Collection mise à jour :', data);
});
```

---

## 🔒 Sécurité

### ✅ À faire
- ✅ Mettre `.env.local` dans `.gitignore` 
- ✅ Utiliser Firebase Security Rules dans la console Firebase
- ✅ Valider les données côté client ET serveur
- ✅ Utiliser HTTPS en production
- ✅ Limiter les droits Firebase (lire/écrire seulement les données nécessaires)

### ❌ À ne pas faire
- ❌ Ne jamais partager votre API Key publiquement
- ❌ Ne jamais commiter `.env.local`
- ❌ Ne jamais faire confiance aux données du client
- ❌ Ne jamais laisser les Security Rules en lecture/écriture publique

---

## 🔧 Configuration Firebase Console

1. Accéder à [Firebase Console](https://console.firebase.google.com)
2. Sélectionner votre projet : `bricogombo`
3. Configurer les **Security Rules** pour Firestore :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Utilisateurs - chacun peut lire/modifier le sien
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Artisans - tout le monde peut lire, seul l'artisan peut modifier
    match /artisans/{artisanId} {
      allow read: if true;
      allow write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid != null;
    }
    
    // Demandes - utilisateur peut voir/créer les siennes
    match /requests/{requestId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid != null;
    }
  }
}
```

---

## 📱 Service Worker & Firebase

Le Service Worker (`app.js`) est configuré pour :
- ✅ Mettre en cache les assets statiques
- ✅ Utiliser **Network First** pour les requêtes Firebase
- ✅ Fallback offline.html

Les requêtes Firebase sont automatiquement prioritaires réseau.

---

## 📚 Documentation utile

- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
- [Firebase Real-time Database vs Firestore](https://firebase.google.com/docs/database/firestore-choosing)

---

## 🐛 Dépannage

**Erreur : "Firebase is not defined"**
→ Vérifier que les scripts Firebase sont chargés dans `index.html`

**Erreur : "Permission denied" sur Firestore**
→ Vérifier les Security Rules dans Firebase Console

**Les données ne se synchronisent pas**
→ Vérifier que `listenToCollection()` est appelé et actif

**Service Worker bloque les requêtes Firebase**
→ Vérifié automatiquement - les requêtes Firebase utilisent Network First

---

✅ Intégration complète ! Vous êtes prêt à développer.
