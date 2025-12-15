import { User } from "firebase/auth";

export async function fetchAndStoreNeonProfile(idToken: string) {
  const res = await fetch("/api/users/data/profile", {
    headers: { Authorization: `Bearer ${idToken}` },
  });

  if (!res.ok) throw new Error("Neon profile fetch failed");

  const neonProfile = await res.json();

  if (neonProfile) {
    localStorage.setItem("eztrack_neon_user", JSON.stringify(neonProfile));
  } else {
    localStorage.removeItem("eztrack_neon_user");
  }

  return neonProfile;
}

export function saveFirebaseProfile(user: User | null) {
  if (!user) {
    localStorage.removeItem("eztrack_firebase_user");
    return;
  }

  const firebaseProfile = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };

  localStorage.setItem("eztrack_firebase_user", JSON.stringify(firebaseProfile));
}

export function getFirebaseProfile() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("eztrack_firebase_user");
  return raw ? JSON.parse(raw) : null;
}

export function getNeonProfile() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("eztrack_neon_user");
  return raw ? JSON.parse(raw) : null;
}
