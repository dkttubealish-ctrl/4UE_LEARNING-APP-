
import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
  doc,
  getDoc,
  collection,
  getCountFromServer
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const message = document.getElementById("adminMessage");
const content = document.getElementById("adminContent");

async function loadStatistics() {
  const collections = [
    ["students", "studentCount"],
    ["courses", "courseCount"],
    ["materials", "materialCount"],
    ["exams", "examCount"]
  ];

  try {
    for (const [name, elementId] of collections) {
      const result = await getCountFromServer(
        collection(db, name)
      );

      document.getElementById(elementId).textContent =
        result.data().count;
    }
  } catch (error) {
    message.textContent =
      "Could not load statistics: " + error.message;
  }
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    message.textContent = "Please sign in first.";
    window.location.href = "login.html";
    return;
  }

  try {
    const adminRef = doc(db, "admins", user.uid);
    const adminSnapshot = await getDoc(adminRef);

    if (!adminSnapshot.exists() ||
        adminSnapshot.data().role !== "admin" ||
        adminSnapshot.data().active !== true) {
      message.textContent =
        "Access denied. Administrator permission required.";
      return;
    }

    message.textContent = "Welcome, Administrator!";
    content.hidden = false;

    await loadStatistics();

  } catch (error) {
    message.textContent =
      "Access verification failed: " + error.message;
  }
});

document.getElementById("logoutBtn").addEventListener(
  "click",
  async () => {
    await signOut(auth);
    window.location.href = "login.html";
  }
);

document.getElementById("refreshBtn").addEventListener(
  "click",
  loadStatistics
);
