
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-storage.js";

// 4U Firebase Configuration
const firebaseConfig = {
  apiKey: "YOUR_EXISTING_API_KEY",
  authDomain: "ue--learning.firebaseapp.com",
  projectId: "ue--learning",
  storageBucket: "ue--learning.firebasestorage.app",
  messagingSenderId: "496257877417",
  appId: "1:496257877417:web:1fbd83c67949b26939f0b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export services
export { app, auth, db, storage };
