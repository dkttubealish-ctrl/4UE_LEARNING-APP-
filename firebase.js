
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// 4U Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRq5V8F1bibxWUE1zOKqsPoXeHWUyiQlQ",
  authDomain: "ue--learning.firebaseapp.com",
  projectId: "ue--learning",
  storageBucket: "ue--learning.firebasestorage.app",
  messagingSenderId: "496257877417",
  appId: "1:496257877417:web:1fbd83c67949b26939f0b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Export Firebase services
export { app, auth, db };
