/* ============================================================
   Main Application
   Exemple d'utilisation de Firebase
   ============================================================ */

import { login, logout, onAuthStateChanged, getCollection, addDocument } from './firebase-utils.js';

/* ── RÉAGIR AUX CHANGEMENTS D'AUTHENTIFICATION ── */
onAuthStateChanged(user => {
    if (user) {
        console.log('👤 Utilisateur connecté :', user.email);
        document.body.classList.add('authenticated');
        loadDashboard();
    } else {
        console.log('🔓 Utilisateur déconnecté');
        document.body.classList.remove('authenticated');
        showLoginForm();
    }
});

/* ── CHARGEMENT LES ARTISANS (EXEMPLE) ── */
async function loadCraftspeople() {
    try {
        const craftspeople = await getCollection('artisans', [
            { field: 'verified', operator: '==', value: true }
        ]);
        console.log('🔨 Artisans chargés :', craftspeople);
        displayCraftspeople(craftspeople);
    } catch (error) {
        console.error('Erreur chargement artisans :', error);
    }
}

function displayCraftspeople(craftspeople) {
    const container = document.getElementById('craftspeople-container');
    if (!container) return;

    container.innerHTML = craftspeople
        .map(artisan => `
            <div class="artisan-card">
                <h3>${artisan.name}</h3>
                <p>${artisan.specialty}</p>
                <p>⭐ ${artisan.rating || 0}/5</p>
                <button onclick="contactArtisan('${artisan.id}')">Contacter</button>
            </div>
        `)
        .join('');
}

/* ── FORMULAIRE DE CONNEXION ── */
async function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        await login(email, password);
        console.log('✅ Connexion réussie');
    } catch (error) {
        alert('❌ Erreur de connexion : ' + error.message);
    }
}

/* ── DÉCONNEXION ── */
async function handleLogout() {
    try {
        await logout();
    } catch (error) {
        console.error('Erreur déconnexion :', error);
    }
}

/* ── INITIALISATION ── */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Application Brico Gombo démarrée');
    loadCraftspeople();

    // Lier les événements si les éléments existent
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) loginBtn.addEventListener('click', handleLogin);

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
});

/* ── AFFICHAGE DASHBOARD ── */
function loadDashboard() {
    const dashboard = document.getElementById('dashboard');
    if (dashboard) dashboard.style.display = 'block';
}

function showLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.style.display = 'block';
}

/* Exporte pour utilisation externe */
export { handleLogin, handleLogout, loadCraftspeople };
