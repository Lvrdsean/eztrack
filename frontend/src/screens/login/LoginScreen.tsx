/* eslint-disable @typescript-eslint/no-explicit-any */
import "./LoginScreen.scss";
import React, { useState } from "react";
import { auth } from "../../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import EzTrack from "../../assets/svg/EzTrack";
import Button from "../../components/button/Button";
import { ButtonType } from "../../types/Button";

const LoginScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [activeModal, setActiveModal] = useState<
        "login" | "forgot" | "signup" | "reset" | "success"
    >("login");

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
            {activeModal === "login" && (
                <div className="login__modal">
                    <EzTrack />
                    <div className="login__input_container">
                        <p>Email</p>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <p>Password</p>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <Button
                            className="login__forgot_password_button"
                            onClick={() => setActiveModal("forgot")}
                            type={ButtonType.LINK}
                        >
                            Forgot password?
                        </Button>
                        {error && <p className="error">{error}</p>}
                    </div>
                    <Button
                        className="login__login_button"
                        onClick={() => handleLogin}
                        type={ButtonType.PRIMARY_BLUE}
                    >
                        Login
                    </Button>
                    <div className="login__account_container">
                        <p>Don't have an account?</p>
                        <Button
                            onClick={() => setActiveModal("signup")}
                            type={ButtonType.LINK}
                        >
                            Sign up
                        </Button>
                    </div>
                </div>
            )}

            {activeModal === "forgot" && (
                <div className="login__forgot_modal">
                    <h1 className="login__forgot_header">Forgot Password?</h1>
                    <p className="login__forgot_description">
                        Enter the email associated with your account to reset
                        your password.
                    </p>
                    <div className="login__forgot_input_container">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <Button
                        className="login__send_link_button"
                        onClick={() => {
                            // only go to reset if email is non-empty
                            if (email.trim() !== "") {
                                setActiveModal("reset");
                            }
                        }}
                        type={ButtonType.PRIMARY_BLUE}
                    >
                        Send Link
                    </Button>
                </div>
            )}

            {activeModal === "reset" && (
                <div className="login__forgot_modal">
                    <h1 className="login__forgot_header">Forgot Password?</h1>
                    <p className="login__forgot_description">
                        A link to reset your password has been sent to your
                        email.
                    </p>
                    <Button
                        className="login__login_button--go_to"
                        onClick={() => setActiveModal("login")}
                        type={ButtonType.PRIMARY_BLUE}
                    >
                        Go to Login
                    </Button>
                </div>
            )}

            {activeModal === "signup" && (
                <div className="login__modal">
                    <h2>Create an Account</h2>
                    <input type="email" placeholder="Email" />
                    <input type="password" placeholder="Password" />
                    <input type="password" placeholder="Confirm Password" />
                    <Button onClick={() => {}} type={ButtonType.PRIMARY_BLUE}>
                        Sign Up
                    </Button>
                    <Button
                        onClick={() => setActiveModal("login")}
                        type={ButtonType.LINK}
                    >
                        Back to Login
                    </Button>
                </div>
            )}
        </div>
    );
};

export default LoginScreen;
