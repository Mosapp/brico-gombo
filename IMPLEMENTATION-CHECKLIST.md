# ✅ Checklist d'implémentation Firebase

## Phase 1 : Configuration de base
- [ ] Vérifier que votre projet Firebase existe (bricogombo)
- [ ] Copier les credentials Firebase (déjà fournis)
- [ ] Créer/mettre à jour `.env.local` avec les variables d'environnement
- [ ] Ajouter `.env.local` à `.gitignore`

## Phase 2 : Fichiers de base
- [x] `firebase-config.js` — Initialisation Firebase
- [x] `firebase-utils.js` — Fonctions réutilisables
- [x] `main.js` — Application principale (exemple)
- [x] `.env.local` — Variables d'environnement sécurisées
- [x] `.gitignore` — Ignorer les fichiers sensibles

## Phase 3 : Intégration HTML
- [ ] Ajouter les scripts Firebase dans `index.html` (voir `FIREBASE-HTML-SETUP.html`)
- [ ] Remplacer le script d'initialisation en dur par les variables d'env
- [ ] Tester que Firebase se charge correctement (ouvrir la console du navigateur)

## Phase 4 : Configurez Firestore (Firebase Console)
- [ ] Créer la base Firestore dans le projet `bricogombo`
- [ ] Créer les collections selon `FIRESTORE-SCHEMA.md`
- [ ] Configurer les Security Rules (voir `FIREBASE-SETUP.md`)
- [ ] Tester les règles en lecture/écriture

## Phase 5 : Configurez l'authentification
- [ ] Activer "Email/Password" dans Firebase Auth
- [ ] (Optionnel) Activer "Google Sign-In"
- [ ] (Optionnel) Activer "Phone Authentication"
- [ ] Configurer les emails de vérification

## Phase 6 : Développement des features
- [ ] Implémenter la page de login/signup
- [ ] Ajouter la gestion d'authentification avec `onAuthStateChanged()`
- [ ] Implémenter le listing des artisans avec `getCollection()`
- [ ] Implémenter la création de demandes avec `addDocument()`
- [ ] Ajouter l'écoute temps réel avec `listenToCollection()`
- [ ] Implémenter le système de notifications

## Phase 7 : Stockage des fichiers (Storage)
- [ ] Créer les dossiers dans Firebase Storage (`/users`, `/artisans`, `/requests`)
- [ ] Implémenter l'upload avec Firebase Storage
- [ ] Configurer les Security Rules pour Storage

## Phase 8 : Sécurité & Production
- [ ] Vérifier que `.env.local` n'est pas commité
- [ ] Tester les Security Rules en détail
- [ ] Activer les limites d'utilisation Firebase (quota)
- [ ] Configurer un domaine autorisé dans Firebase Console
- [ ] Mettre en place les backups Firebase
- [ ] Configurer le monitoring Firebase

## Phase 9 : Déploiement (Firebase Hosting)
- [ ] Installer Firebase CLI : `npm install -g firebase-tools`
- [ ] Initialiser le projet : `firebase init`
- [ ] Configurer `firebase.json` et `.firebaserc`
- [ ] Déployer : `firebase deploy`
- [ ] Vérifier les logs avec `firebase open logging`

---

## 🔧 Commandes Firebase CLI

```bash
# Installation
npm install -g firebase-tools

# Login
firebase login

# Initialiser le projet
firebase init

# Développement local
firebase emulators:start

# Déploiement
firebase deploy

# Voir les logs
firebase functions:log

# Ouvrir la console
firebase open console
```

---

## 📝 Notes importantes

### Avant de coder
- ✅ Lire `FIREBASE-SETUP.md` complètement
- ✅ Créer les collections Firestore dans la console Firebase
- ✅ Configurer les Security Rules

### Pendant le développement
- ✅ Utiliser les fonctions de `firebase-utils.js`
- ✅ Toujours vérifier les erreurs dans la console du navigateur
- ✅ Tester en mode hors-ligne avec le Service Worker

### Avant la production
- ✅ Vérifier que `.env.local` ne contient pas d'erreurs
- ✅ Tester toutes les Security Rules
- ✅ Limiter les droits Firebase au minimum
- ✅ Surveiller l'utilisation de Firestore

---

## 🆘 Aide rapide

**Q : Firebase is not defined dans la console**
R : Vérifier que les scripts `<script src="firebase..."></script>` sont dans `index.html` AVANT le script de config

**Q : "Permission denied" sur Firestore**
R : Les Security Rules sont probablement restrictives. Voir Firebase Console → Firestore → Rules

**Q : Les données ne se synchronisent pas**
R : Vérifier que `listenToCollection()` est appelé et qu'il n'y a pas d'erreur réseau

**Q : Service Worker bloque les requêtes**
R : Les requêtes Firebase utilisent automatiquement Network First - vérifier app.js

**Q : Mes variables d'environnement ne se chargent pas**
R : Vérifier que vous utilisez `process.env.VITE_*` (Vite) ou `import.meta.env` (moderne)

---

## ✨ Prochaines étapes après déploiement

1. Analyser l'utilisation avec Firebase Analytics
2. Implémenter Firebase Cloud Functions pour les tâches serveur
3. Ajouter les notifications push avec Cloud Messaging
4. Mettre en place les logs avec Crashlytics
5. Optimiser les performances avec le monitoring Firebase

---

**Bonne chance ! 🚀** N'hésitez pas à consulter la documentation Firebase officielle pour des détails supplémentaires.
