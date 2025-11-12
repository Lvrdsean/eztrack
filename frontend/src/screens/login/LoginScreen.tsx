/* eslint-disable @typescript-eslint/no-explicit-any */
import "./LoginScreen.scss";
import { useState } from "react";
import { ModalType } from "@/types/Modal";
import AuthService from "@/services/AuthService";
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

    const handleLogin = async () => {
    try {
        const { user, data } = await AuthService.login(email, password);
        console.log("Firebase user:", user);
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
                    onLogin={() => handleLogin()}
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
