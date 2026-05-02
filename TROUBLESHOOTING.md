# 🔧 Guide de dépannage - Erreurs login/signup Firebase

## 🎯 Si vous avez une erreur lors de l'inscription ou connexion

### Étape 1 : Ouvrir le diagnostic Firebase

1. Ouvrir [FIREBASE-DIAGNOSTIC.html](FIREBASE-DIAGNOSTIC.html) dans un navigateur
2. Cliquer sur "Exécuter le diagnostic"
3. Lire les résultats ✅/❌

---

## 🔍 Diagnostic rapide - Ouvrir la Console (F12)

**Appuyer sur `F12`** dans votre navigateur, onglet **Console**, et vérifier :

### ✅ Si vous voyez :
```
✅ Firebase initialisé avec succès
```
→ Firebase fonctionne correctement, passez à l'étape 2

### ❌ Si vous voyez :
```
❌ Erreur initialisation Firebase: [ERROR MESSAGE]
```
→ Aller à la section **"Firebase ne s'initialise pas"** ci-dessous

---

## 🚨 Problèmes courants et solutions

### 1. **"Firebase is not defined"**

**Cause :** Les scripts Firebase ne sont pas chargés
**Solution :**
- Vérifier dans `index.html` que ces lignes existent dans le `<head>` :
```html
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
```

---

### 2. **"auth/user-not-found" en connexion**

**Cause :** Le compte n'existe pas
**Solution :**
1. Avez-vous créé un compte (inscription) avant ?
2. Vérifier l'email : pas d'espaces, bien orthographié
3. Créer un nouveau compte

---

### 3. **"auth/wrong-password"**

**Cause :** Mot de passe incorrect
**Solution :**
1. Vérifier que Caps Lock est bien OFF
2. Le mot de passe doit faire **minimum 6 caractères**
3. Réinitialiser le mot de passe en console :
```javascript
firebase.auth().sendPasswordResetEmail('votre@email.com')
    .then(() => console.log('Email de réinitialisation envoyé'))
    .catch(e => console.error('Erreur:', e));
```

---

### 4. **"auth/email-already-in-use"**

**Cause :** Cet email est déjà inscrit
**Solution :**
- Utiliser une autre adresse email
- Ou essayer de **vous connecter** avec ce compte (pas vous inscrire à nouveau)

---

### 5. **"auth/invalid-email"**

**Cause :** Format d'email invalide
**Solution :**
- Format correct : `prenom.nom@domaine.com`
- ❌ Mauvais : `prenom.nom@` ou `@domaine.com`

---

### 6. **"auth/weak-password"**

**Cause :** Mot de passe trop faible
**Solution :**
- Minimum 6 caractères
- Exemple bon mot de passe : `MonPassword123`

---

### 7. **"Network request failed" ou "Pas de connexion internet"**

**Cause :** Pas de connexion internet
**Solution :**
1. Vérifier que WiFi/données mobiles sont activés
2. Vérifier que c'est connecté (voir le WiFi icon)
3. Réessayer dans quelques secondes
4. Vérifier dans le navigateur que d'autres sites se chargent

---

### 8. **"too-many-requests"**

**Cause :** Trop de tentatives de connexion échouées
**Solution :**
- Attendre 15 minutes avant de réessayer
- Vous étiez bloqué pour sécurité

---

### 9. **"permission-denied"**

**Cause :** Les Security Rules de Firestore bloquent l'accès
**Solution :**
1. Aller dans [Firebase Console](https://console.firebase.google.com)
2. Projet `bricogombo` → Firestore → Onglet **Rules**
3. Vérifier que les règles permettent les écritures :

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, create: if true;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

---

## 🤖 Test manuel en Console (F12)

### Tester la création de compte

```javascript
// Remplacer par vos données
const testEmail = "test123@example.com";
const testPassword = "MonPass123";

firebase.auth().createUserWithEmailAndPassword(testEmail, testPassword)
    .then(cred => {
        console.log('✅ Compte créé:', cred.user.uid);
        
        // Ajouter aux données utilisateur
        return firebase.firestore().collection('users').doc(cred.user.uid).set({
            nom: 'Test User',
            email: testEmail,
            telephone: '0750000000',
            role: 'client',
            createdAt: new Date()
        });
    })
    .then(() => console.log('✅ Profil créé dans Firestore'))
    .catch(e => console.error('❌ Erreur:', e.code, e.message));
```

### Tester la connexion

```javascript
const testEmail = "test123@example.com";
const testPassword = "MonPass123";

firebase.auth().signInWithEmailAndPassword(testEmail, testPassword)
    .then(cred => {
        console.log('✅ Connecté:', cred.user.email);
        
        // Charger le profil
        return firebase.firestore().collection('users').doc(cred.user.uid).get();
    })
    .then(snap => console.log('✅ Profil:', snap.data()))
    .catch(e => console.error('❌ Erreur:', e.code, e.message));
```

---

## ✅ Checklist avant de contacter le support

- [ ] J'ai vérifiez que Firebase est initialisé (console F12)
- [ ] J'ai essayé le diagnostic : FIREBASE-DIAGNOSTIC.html
- [ ] Ma connexion internet fonctionne
- [ ] L'email est au bon format : `xxx@yyy.zzz`
- [ ] Le mot de passe fait 6+ caractères
- [ ] Je vois le message d'erreur exact dans la console (F12)
- [ ] J'ai attendu 15 min après une erreur "too-many-requests"

---

## 📚 Ressources

- **Console Firebase** : https://console.firebase.google.com
- **Documentation Firebase Auth** : https://firebase.google.com/docs/auth
- **Firestore Rules** : https://firebase.google.com/docs/firestore/security/start
- **Codes d'erreur** : https://firebase.google.com/docs/auth/admin/errors

---

## 💬 Si ça ne marche toujours pas

Ouvrez le fichier FIREBASE-DIAGNOSTIC.html et :

1. Cliquez sur **"Exécuter le diagnostic"**
2. Prenez une **capture d'écran** des résultats ❌
3. Ouvrez la **Console (F12)** 
4. Prenez une **capture** de tous les messages en rouge/orange
5. Contactez le support avec ces captures

---

**Bonne chance ! 🚀**
