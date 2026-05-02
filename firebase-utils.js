/* ============================================================
   Utilitaires Firebase
   Fonctions réutilisables pour Auth, Firestore, Storage
   ============================================================ */

import { auth, db, storage } from './firebase-config.js';

/* ── AUTHENTIFICATION ── */

export async function signup(email, password) {
    try {
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        console.log('✅ Utilisateur créé :', userCredential.user.uid);
        return userCredential.user;
    } catch (error) {
        console.error('❌ Erreur inscription :', error.message);
        throw error;
    }
}

export async function login(email, password) {
    try {
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        console.log('✅ Connecté :', userCredential.user.email);
        return userCredential.user;
    } catch (error) {
        console.error('❌ Erreur connexion :', error.message);
        throw error;
    }
}

export async function logout() {
    try {
        await firebase.auth().signOut();
        console.log('✅ Déconnexion réussie');
    } catch (error) {
        console.error('❌ Erreur déconnexion :', error.message);
        throw error;
    }
}

export function onAuthStateChanged(callback) {
    return firebase.auth().onAuthStateChanged(callback);
}

/* ── FIRESTORE - Lecture ── */

export async function getDocument(collection, docId) {
    try {
        const doc = await firebase.firestore().collection(collection).doc(docId).get();
        if (doc.exists) {
            return { ...doc.data(), id: doc.id };
        } else {
            console.warn(`Document ${docId} non trouvé`);
            return null;
        }
    } catch (error) {
        console.error('❌ Erreur lecture document :', error.message);
        throw error;
    }
}

export async function getCollection(collection, filters = []) {
    try {
        let query = firebase.firestore().collection(collection);

        // Appliquer les filtres
        filters.forEach(({ field, operator, value }) => {
            query = query.where(field, operator, value);
        });

        const snapshot = await query.get();
        return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    } catch (error) {
        console.error('❌ Erreur lecture collection :', error.message);
        throw error;
    }
}

/* ── FIRESTORE - Écriture ── */

export async function addDocument(collection, data) {
    try {
        const docRef = await firebase.firestore().collection(collection).add({
            ...data,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('✅ Document créé :', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('❌ Erreur création document :', error.message);
        throw error;
    }
}

export async function updateDocument(collection, docId, data) {
    try {
        await firebase.firestore().collection(collection).doc(docId).update({
            ...data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('✅ Document mis à jour :', docId);
    } catch (error) {
        console.error('❌ Erreur mise à jour :', error.message);
        throw error;
    }
}

export async function deleteDocument(collection, docId) {
    try {
        await firebase.firestore().collection(collection).doc(docId).delete();
        console.log('✅ Document supprimé :', docId);
    } catch (error) {
        console.error('❌ Erreur suppression :', error.message);
        throw error;
    }
}

/* ── ECOUTE TEMPS RÉEL ── */

export function listenToDocument(collection, docId, callback) {
    return firebase.firestore()
        .collection(collection)
        .doc(docId)
        .onSnapshot(
            doc => {
                if (doc.exists) {
                    callback({ ...doc.data(), id: doc.id });
                }
            },
            error => console.error('❌ Erreur écoute document :', error)
        );
}

export function listenToCollection(collection, filters = [], callback) {
    let query = firebase.firestore().collection(collection);

    filters.forEach(({ field, operator, value }) => {
        query = query.where(field, operator, value);
    });

    return query.onSnapshot(
        snapshot => {
            const data = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            callback(data);
        },
        error => console.error('❌ Erreur écoute collection :', error)
    );
}
