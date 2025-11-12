// src/services/AuthService.ts
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";

class AuthService {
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

  // static async signup(...) {}
  // static async logout() {}




}

export default AuthService;
