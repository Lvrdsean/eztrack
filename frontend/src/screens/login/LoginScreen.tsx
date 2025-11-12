/* eslint-disable @typescript-eslint/no-explicit-any */
import "./LoginScreen.scss";
import { useState } from "react";
import { ModalType } from "@/types/Modal";
import { auth } from "../../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import LoginModal from "@/screens/login/components/LoginModal";
import ForgotPasswordModal from "@/screens/login/components/ForgotPasswordModal";
import ResetConfirmModal from "@/screens/login/components/ResetConfirmModal";
import SignUpModal from "@/screens/login/components/SignUpModal";
import SignUpSuccessModal from "@/screens/login/components/SignUpSuccessModal";

const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [activeModal, setActiveModal] = useState<ModalType>(ModalType.LOGIN);

    // event handlers
    const handleLogin = async (e: any) => {
        e.preventDefault();
        try {
            // Sign in with Firebase
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
            const user = userCredential.user;
            console.log("Firebase logged in:", user);

            // Retrieve the Firebase ID token
            const token = await user.getIdToken();

            // Send it to your backend for verification
            const res = await fetch("http://localhost:5050/api/users/profile", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`, // ** This is key **
                },
            });

            const data = await res.json();
            console.log("Backend response:", data);
        } catch (err: any) {
            console.error("Login error:", err);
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
                    onLogin={handleLogin}
                    onForgot={() => setActiveModal(ModalType.FORGOT_PASSWORD)}
                    onSignup={() => setActiveModal(ModalType.SIGNUP)}
                />
            )}

            {activeModal === ModalType.FORGOT_PASSWORD && (
                <ForgotPasswordModal
                    email={email}
                    setEmail={setEmail}
                    onSendLink={() => setActiveModal(ModalType.RESET_CONFIRM)}
                />
            )}

            {activeModal === ModalType.RESET_CONFIRM && (
                <ResetConfirmModal
                    onLogin={() => setActiveModal(ModalType.LOGIN)}
                />
            )}

            {activeModal === ModalType.SIGNUP && (
                <SignUpModal
                    onSuccess={() => setActiveModal(ModalType.SIGNUP_SUCCESS)}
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
