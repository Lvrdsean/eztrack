// src/services/AuthService.ts
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, UserCredential, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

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
    // TODO: Call this in back end instead. Remove password from user table. Firebase for Signup but email references to profile
    // Firebase API call to create a new user with email/password
    return await createUserWithEmailAndPassword(auth, email, password);
  } 

  static async logout() {
    await signOut(auth);
  }

}

export default AuthService;
