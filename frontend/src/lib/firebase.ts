// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCNLHBJnezlNYqgDyH1SE7S6UP8Vks_F50",
  authDomain: "eztrack-1f184.firebaseapp.com",
  projectId: "eztrack-1f184",
  storageBucket: "eztrack-1f184.firebasestorage.app",
  messagingSenderId: "25676318947",
  appId: "1:25676318947:web:2beaeeaa262585a510ddd6",
  measurementId: "G-D5N6QRL3SG"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

export { auth };
export default app;