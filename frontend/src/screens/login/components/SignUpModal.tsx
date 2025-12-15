/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import "./SignUpModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackLogo from "@/assets/svg/EzTrackLogo";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";
import Input from "@/components/input/Input";
import { fileToBase64 } from "@/utils/Converter";
import { auth } from "@/lib/firebase";
import { useRef, useState } from "react";

type SignUpModalProps = {
  setters: {
    setFirstName: (value: string) => void;
    setLastName: (value: string) => void;
    setEmail: (value: string) => void;
    setPassword: (value: string) => void;
    setPosition: (value: string) => void;
    setPhoneNumber: (value: string) => void;
  };
  values: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    position: string;
    phoneNumber: string;
  };
  onSuccess: () => void; // your existing signup flow
  onLogin: () => void;
};

const BACKEND_URL = "http://localhost:5050";

const SignUpModal: React.FC<SignUpModalProps> = ({
  setters,
  values,
  onSuccess: handleSignUp,
  onLogin,
}) => {
  const [error, setError] = useState<string | null>(null);

  // hidden inputs
  const picInputRef = useRef<HTMLInputElement | null>(null);
  const resumeInputRef = useRef<HTMLInputElement | null>(null);

  // store selected files (upload AFTER signup)
  const [selectedPic, setSelectedPic] = useState<File | null>(null);
  const [selectedResume, setSelectedResume] = useState<File | null>(null);

  const uploadingRef = useRef(false);

  // ---------- pickers ----------
  const handlePickPic = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    if (uploadingRef.current) return;
    picInputRef.current?.click();
  };

  const handlePickResume = (e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.preventDefault();
    if (uploadingRef.current) return;
    resumeInputRef.current?.click();
  };

  const handlePicSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setSelectedPic(file);
    e.target.value = "";
  };

  const handleResumeSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setSelectedResume(file);
    e.target.value = "";
  };

  // ---------- uploads ----------
  async function uploadProfilePic(file: File) {
    const user = auth.currentUser;
    if (!user) throw new Error("Not signed in");

    const token = await user.getIdToken();
    const imageBase64 = await fileToBase64(file);

    const res = await fetch(`${BACKEND_URL}/profile/picture`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        imageBase64,
        mimeType: file.type,
      }),
    });

    if (!res.ok) throw new Error(`Profile picture upload failed (${res.status})`);
  }

  async function uploadResume(file: File) {
    const user = auth.currentUser;
    if (!user) throw new Error("Not signed in");

    if (file.type !== "application/pdf") {
      throw new Error("Resume must be a PDF");
    }

    const token = await user.getIdToken();
    const fileBase64 = await fileToBase64(file);

    const res = await fetch(`${BACKEND_URL}/profile/resumes`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fileBase64,
        mimeType: file.type,
        filename: file.name,
      }),
    });

    if (!res.ok) throw new Error(`Resume upload failed (${res.status})`);
  }

  // ---------- signup click ----------
  const onSignUpClick = async () => {
    if (uploadingRef.current) return;
    uploadingRef.current = true;

    try {
      setError(null);

      // 1) your existing signup flow (Firebase + Neon)
      await Promise.resolve(handleSignUp());

      // 2) now user is signed in; upload optional files
      if (selectedPic) await uploadProfilePic(selectedPic);
      if (selectedResume) await uploadResume(selectedResume);
    } catch (err: any) {
      console.error("Sign Up error:", err);
      setError(err?.message ?? "Sign up failed");
    } finally {
      uploadingRef.current = false;
    }
  };

  return (
    <Modal className="signup_modal">
      <EzTrackLogo className="signup_modal__logo" />

      <div className="signup_modal__input_container">
        <Input
          className="signup_modal__input"
          label="First Name"
          type="text"
          placeholder="First Name"
          value={values.firstName}
          onChange={(e) => setters.setFirstName(e.target.value)}
        />
        <Input
          className="signup_modal__input"
          label="Last Name"
          type="text"
          placeholder="Last Name"
          value={values.lastName}
          onChange={(e) => setters.setLastName(e.target.value)}
        />
        <Input
          className="signup_modal__input"
          label="Email"
          type="text"
          placeholder="Email"
          value={values.email}
          onChange={(e) => setters.setEmail(e.target.value)}
        />
        <Input
          className="signup_modal__input"
          label="Password"
          type="password"
          placeholder="Password"
          value={values.password}
          onChange={(e) => setters.setPassword(e.target.value)}
        />
        <Input
          className="signup_modal__input"
          label="Position"
          type="text"
          placeholder="Position"
          value={values.position}
          onChange={(e) => setters.setPosition(e.target.value)}
        />
        <Input
          className="signup_modal__input"
          label="Phone Number"
          type="tel"
          placeholder="Phone Number"
          value={values.phoneNumber}
          onChange={(e) => setters.setPhoneNumber(e.target.value)}
        />
      </div>

      <div className="signup_modal__upload_container">
        {/* Resume */}
        <div className="signup_modal__field">
          <p>Upload Resume</p>
          <input
            ref={resumeInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleResumeSelected}
            style={{ display: "none" }}
          />
          <Button className="signup_modal__upload" onClick={handlePickResume} type={ButtonType.LINK}>
            <Upload />
          </Button>
          <Button onClick={handlePickResume} type={ButtonType.LINK}>
            Browse Files
          </Button>
          {selectedResume && <p className="signup_modal__file_name">{selectedResume.name}</p>}
        </div>

        {/* Profile pic */}
        <div className="signup_modal__field">
          <p>Upload Profile Picture</p>
          <input
            ref={picInputRef}
            type="file"
            accept="image/*"
            onChange={handlePicSelected}
            style={{ display: "none" }}
          />
          <Button className="signup_modal__upload" onClick={handlePickPic} type={ButtonType.LINK}>
            <Upload />
          </Button>
          <Button onClick={handlePickPic} type={ButtonType.LINK}>
            Browse Files
          </Button>
          {selectedPic && <p className="signup_modal__file_name">{selectedPic.name}</p>}
        </div>
      </div>

      {error && <p className="signup_modal__error">{error}</p>}

      <Button className="signup_modal__signup_button" onClick={onSignUpClick} type={ButtonType.BLUE}>
        Sign Up
      </Button>

      {onLogin && (
        <>
          <p className="signup_modal__account_text">Already have an account?</p>
          <Button onClick={onLogin} type={ButtonType.LINK}>
            Login
          </Button>
        </>
      )}
    </Modal>
  );
};

export default SignUpModal;
