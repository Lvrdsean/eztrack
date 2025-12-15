/* eslint-disable @typescript-eslint/no-explicit-any */
// src/services/AuthService.ts
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, UserCredential, signOut, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../lib/firebase";
import { fileToBase64 } from "@/utils/Converter";

class AuthService {
  private auth = getAuth();
  static async login(email: string, password: string) {

    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log("Firebase logged in:", user);

    // Retrieve the Firebase ID token
    const token = await user.getIdToken();

    // Send it to your backend for verification
    const response = await fetch("http://localhost:5050/api/users/profile", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ** This is key **
      },
    });

    const data = await response.json();
    return { user, data };
  }

  static async signUpWithEmail(email: string, password: string): Promise<UserCredential> {
    // Firebase API call to create a new user with email/password
    return await createUserWithEmailAndPassword(auth, email, password);
  } 

  static async logout() {
    return await signOut(auth);
  }

  static async resetPassword(email: string) {
    sendPasswordResetEmail(auth, email).then(() => {
      console.log("Password reset email sent");
    }).catch((error: any) => {
      console.error("Error sending password reset email:", error);
    });
  }

  static async uploadProfilePic(file:any) {
    const user = auth.currentUser;
    if (!user) throw new Error("Not signed in");

    const token = await user.getIdToken();
    const imageBase64 = await fileToBase64(file);

    const res = await fetch(`http://localhost:5050/profile/picture`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        imageBase64,
        mimeType: file.type, // recommended if you added mime column
      }),
    });

    if (!res.ok) throw new Error("Upload failed");
  }

  static async fetchProfilePicBlobUrl() {
    const user = auth.currentUser;
    if (!user) return null;

    const token = await user.getIdToken();
    const res = await fetch(`http://localhost:5050/profile/picture`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) return null;

    const blob = await res.blob();
    return URL.createObjectURL(blob);
  }


}

export default AuthService;
