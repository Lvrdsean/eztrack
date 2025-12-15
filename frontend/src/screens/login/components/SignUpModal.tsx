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
import { useEffect, useRef, useState } from "react";
import AuthService from "@/services/AuthService";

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
    onSuccess: () => void;
    onLogin: () => void;
};

const SignUpModal: React.FC<SignUpModalProps> = ({ 
    setters, 
    values, 
    onSuccess: handleSignUp, 
    onLogin 
}) => {

    const [picUrl, setPicUrl] = useState<string | null>(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let active = true;
        (async () => {
            const url = await AuthService.fetchProfilePicBlobUrl();
            if (active) setPicUrl(url);
        })();
        return () => { active = false; };
    }, []);

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const uploadingRef = useRef(false);

    const handlePickFile = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault(); 
        if (uploadingRef.current) return;
        fileInputRef.current?.click();
    };

    const handleFileSelected = async (e?: React.ChangeEvent<HTMLInputElement>) => {
        const file = e?.target.files?.[0];
        if (!file) return; // user canceled

        if (uploadingRef.current) return;
        uploadingRef.current = true;

        try {
            await uploadProfilePic(file);
        } finally {
            uploadingRef.current = false;
            e.target.value = "";
        }
    };

    async function uploadProfilePic(file:any ) {
        try{
            const user = auth.currentUser;
            if (!user) throw new Error("Not signed in");

            const token = await user.getIdToken();
            const imageBase64 = await fileToBase64(file);

            await fetch(`http://localhost:5050/profile/picture`, {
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
        } catch (err: any) {
            console.error("Sign Up error:", err);
            setError(err.message);
        }
    
    }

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
                <div className="signup_modal__field">
                    <p>Upload Resume</p>
                    <Button
                        className="signup_modal__upload"
                        onClick={() => {}}
                        type={ButtonType.LINK}
                    >
                        <Upload />
                    </Button>
                    <Button 
                        onClick={() => {}} 
                        type={ButtonType.LINK}
                    >
                        Browse Files
                    </Button>
                </div>
                <div className="signup_modal__field">
                    <p>Upload Profile Picture</p>
                    <input 
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelected}
                        style={{ display: "none" }}
                    />
                    <Button
                        className="signup_modal__upload"
                        onClick={handlePickFile}
                        type={ButtonType.LINK}
                    >
                        <Upload />
                    </Button>
                    <Button onClick={() => {}} type={ButtonType.LINK}>
                        Browse Files
                    </Button>
                </div>
            </div>
            <Button
                className="signup_modal__signup_button"
                onClick={handleSignUp}
                type={ButtonType.BLUE}
            >
                Sign Up
            </Button>
            {onLogin && (
                <>
                    <p className="signup_modal__account_text">
                        Already have an account?
                    </p>
                    <Button onClick={onLogin} type={ButtonType.LINK}>
                        Login
                    </Button>
                </>
            )}
        </Modal>
    );
};

export default SignUpModal;
