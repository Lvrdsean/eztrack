/* eslint-disable @typescript-eslint/no-explicit-any */
import "./LoginScreen.scss";
import { useEffect, useState } from "react";
import { ModalType } from "@/types/Modal";
import AuthService from "@/services/AuthService";
import LoginModal from "@/screens/login/components/LoginModal";
import ForgotPasswordModal from "@/screens/login/components/ForgotPasswordModal";
import ResetConfirmModal from "@/screens/login/components/ResetConfirmModal";
import SignUpModal from "@/screens/login/components/SignUpModal";
import SignUpSuccessModal from "@/screens/login/components/SignUpSuccessModal";
import { onAuthStateChanged, updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { fetchAndStoreNeonProfile, saveFirebaseProfile } from "@/localStorage";
import { auth } from "@/lib/firebase";

const LoginScreen = () => {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const name = `${firstName} ${lastName}`.trim();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [position, setPosition] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const [error, setError] = useState(null);
    const [activeModal, setActiveModal] = useState<ModalType>(ModalType.LOGIN);

    const profileSetters = {
      setFirstName,
      setLastName,
      setEmail,
      setPassword,
      setPosition,
      setPhoneNumber
    };

    const profileValues = {
      firstName,
      lastName, 
      email,
      password,
      position,
      phoneNumber
    };

    useEffect(() => {
      const unsub = onAuthStateChanged(auth, async (user) => {
        if (!user) {
          localStorage.removeItem("eztrack_firebase_user");
          localStorage.removeItem("eztrack_neon_user");
          return;
        }
        // store Firebase Auth profile
        saveFirebaseProfile(user);

        // store Neon DB profile
        const token = await user.getIdToken();
        await fetchAndStoreNeonProfile(token);
      });

      return () => unsub();
  }, []);


    const handleLogin = async () => {
    try {
        const { user, data } = await AuthService.login(email, password);
        console.log("Firebase user:", user);
        console.log("Backend response:", data);
        navigate("/dashboard");
    } catch (err: any) {
        console.error("Login error:", err);
        setError(err.message);
    }
    };

    const handleSignUp = async () => {

      try{
         // Create user in Firebase Auth
        const userCredential = await AuthService.signUpWithEmail(email, password);
        const user = userCredential.user;
        // Optionally update display name in Firebase Auth profile
        if (user && name) {
          await updateProfile(user, { displayName: name });
        }
        // Get Firebase ID token of the newly signed-in user
        const idToken = user && (await user.getIdToken());

        // Send token (and other info) to backend to create user in DB
        await fetch("http://localhost:5050/api/users/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${idToken}`
          },
          body: JSON.stringify({
            firstName,
            lastName,
            position,
            phoneNumber,
            email,
          }),
        });

        // On success, show success modal
        setActiveModal(ModalType.SIGNUP_SUCCESS)
      } catch (err: any) {
        console.error("Sign Up error:", err);
        setError(err.message);
      } 

    };

    const handleReset = async (email: any) => {
    try {
      await AuthService.resetPassword(email);
      setActiveModal(ModalType.RESET_CONFIRM) 
    } catch (err: any) {
        console.error("Reset Password error:", err);
        setError(err.message);
    }
    };


    return (
        <div className="login__screen">
            {activeModal === ModalType.LOGIN && (
                <LoginModal
                    email={email}
                    password={password}
                    error={error}
                    setEmail={setEmail}
                    setPassword={setPassword}
                    onLogin={() => handleLogin()}
                    onForgot={() => setActiveModal(ModalType.FORGOT_PASSWORD)}
                    onSignup={() => setActiveModal(ModalType.SIGNUP)}
                />
            )}

            {activeModal === ModalType.FORGOT_PASSWORD && (
                <ForgotPasswordModal
                    email={email}
                    setEmail={setEmail}
                    onSendLink={() => handleReset(email)}
                />
            )}

            {activeModal === ModalType.RESET_CONFIRM && (
                <ResetConfirmModal
                    onLogin={() => setActiveModal(ModalType.LOGIN)}
                />
            )}

            {activeModal === ModalType.SIGNUP && (
                <SignUpModal
                    setters={profileSetters}
                    values={profileValues}
                    onSuccess={() => handleSignUp()}
                    onLogin={() => setActiveModal(ModalType.LOGIN)}
                />
            )}
            {activeModal === ModalType.SIGNUP_SUCCESS && (
                <SignUpSuccessModal
                    onLogin={() => setActiveModal(ModalType.LOGIN)}
                />
            )}
        </div>
    );
};

export default LoginScreen;
