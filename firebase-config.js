/* ============================================================
   Firebase Configuration
   Initialisation sécurisée avec variables d'environnement
   ============================================================ */

// Configuration depuis variables d'environnement
const firebaseConfig = {
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
    measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialiser Firebase
const app = firebase.initializeApp(firebaseConfig);

// Services Firebase disponibles
export const auth = firebase.auth();
export const db = firebase.firestore();
export const storage = firebase.storage();

// Analytics (optionnel)
if (app.messaging) {
    export const messaging = firebase.messaging();
}

console.log('🔥 Firebase initialisé :', firebaseConfig.projectId);

export { app };
