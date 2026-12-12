
import { auth, db } from "./firebase.js";

import {
  doc,
  getDoc,
  setDoc,
  Timestamp
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// Check the current student's membership

export async function checkMembership() {
  const user = auth.currentUser;

  if (!user) {
    return {
      active: false,
      reason: "login_required"
    };
  }

  const membershipRef = doc(db, "memberships", user.uid);
  const membershipSnap = await getDoc(membershipRef);

  if (!membershipSnap.exists()) {
    return {
      active: false,
      reason: "payment_required"
    };
  }

  const membership = membershipSnap.data();

  const now = Date.now();
  const expiry = membership.expiryDate?.toMillis();

  if (
    membership.status !== "active" ||
    membership.paymentStatus !== "verified" ||
    !expiry ||
    expiry <= now
  ) {
    return {
      active: false,
      reason: "expired_or_unverified"
    };
  }

  return {
    active: true,
    plan: "all_access",
    expiryDate: membership.expiryDate
  };
}

// Activate membership after trusted payment verification.
// This function must only be called by a secure admin backend.

export async function activateMembership(userId, paymentId) {
  throw new Error(
    "Membership activation must be performed by a trusted admin backend."
  );
}
