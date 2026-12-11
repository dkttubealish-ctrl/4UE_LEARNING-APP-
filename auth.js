
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// STUDENT REGISTRATION
export async function registerStudent(email, password) {
  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    return result.user;
  } catch (error) {
    throw error;
  }
}

// STUDENT LOGIN
export async function loginStudent(email, password) {
  try {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return result.user;
  } catch (error) {
    throw error;
  }
}

// STUDENT LOGOUT
export async function logoutStudent() {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
}
