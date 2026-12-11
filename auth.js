
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// STUDENT REGISTRATION
export async function registerStudent(student) {
  const result = await createUserWithEmailAndPassword(
    auth,
    student.email,
    student.password
  );

  await setDoc(doc(db, "students", result.user.uid), {
    uid: result.user.uid,
    fullName: student.fullName,
    email: student.email,
    education: student.education,
    language: student.language,
    createdAt: serverTimestamp()
  });

  return result.user;
}

// STUDENT LOGIN
export async function loginStudent(email, password) {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  window.location.href = "student-dashboard.html";

  return result.user;
}

// STUDENT LOGOUT
export async function logoutStudent() {
  await signOut(auth);
}
