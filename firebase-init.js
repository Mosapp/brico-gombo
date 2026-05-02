/* ============================================================
   Firebase Initialization - SIMPLE & ROBUST
   ============================================================ */

console.log("🔥 Step 1: firebase-init.js loaded");

// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyDcYeNymvdF6GElb-T3oJJw4gftKMAUfks",
    authDomain: "bricogombo.firebaseapp.com",
    projectId: "bricogombo",
    storageBucket: "bricogombo.firebasestorage.app",
    messagingSenderId: "270102415145",
    appId: "1:270102415145:web:5b7ce417ece3d729f91938"
};

// Check Firebase SDK
console.log("🔥 Step 2: Check Firebase SDK...", typeof firebase);

if (typeof firebase === 'undefined') {
    console.error("❌ Firebase SDK NOT loaded! Check CDN scripts in HTML");
} else {
    console.log("✅ Firebase SDK loaded");
    
    try {
        // Try to init
        firebase.initializeApp(firebaseConfig);
        console.log("✅ Firebase initialized");
    } catch (err) {
        if (err.code === "app/duplicate-app") {
            console.log("✅ Firebase already initialized (OK)");
        } else {
            console.error("❌ Firebase init error:", err.message);
        }
    }
    
    // Get modules
    window.auth = firebase.auth();
    window.db = firebase.firestore();
    
    console.log("✅ auth available:", typeof window.auth);
    console.log("✅ db available:", typeof window.db);
}
