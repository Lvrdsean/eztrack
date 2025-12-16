"use client";

import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const BACKEND_URL = `http://localhost:5050`;

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        localStorage.removeItem("eztrack_firebase_user");
        localStorage.removeItem("eztrack_neon_user");
        return;
      }

      // cache Firebase profile
      localStorage.setItem(
        "eztrack_firebase_user",
        JSON.stringify({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
        })
      );

      // fetch Neon user from your backend
      const token = await user.getIdToken();
      const res = await fetch(`${BACKEND_URL}/api/users/data/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const neonUser = await res.json();
        if (neonUser) {
          localStorage.setItem("eztrack_neon_user", JSON.stringify(neonUser));
        }
        console.log("Neon user fetched and stored:", neonUser);
      }
    });

    return () => unsub();
  }, []);

  return <>{children}</>;
}
