
/* =================================
   4U LEARNING - FIREBASE CONNECTION
================================= */

import { initializeApp }
from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { getAuth }
from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import { getFirestore }
from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

// REPLACE WITH YOUR FIREBASE PROJECT DETAILS
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Database
export const db = getFirestore(app);

console.log("4U Firebase initialized!");
