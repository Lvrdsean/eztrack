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

  const handleLogin = async (e:any) => {
    e.preventDefault();
    try {
      // Sign in with Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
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
      <div className="login__modal">
        <EzTrack />
          <form onSubmit={handleLogin}>
            <div className="login__input_container">
                <p>Username</p>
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
                    onClick={() => {}}
                    type={ButtonType.LINK}
                >
                    Forgot password?
                </Button>
                {error && <p className="error">{error}</p>}
            </div>
            <Button
                className="login__login_button"
                onClick={() => {}}
                type={ButtonType.PRIMARY_BLUE}
            >
                Login
            </Button>
            <div className="login__account_container">
                <p>Don't have an account?</p>
                <Button onClick={() => {}} type={ButtonType.LINK}>
                    Sign up
                </Button>
            </div>
          </form>
      </div>
    </div>
  );
};

export default LoginScreen;
