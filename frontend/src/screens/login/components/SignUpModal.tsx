/* eslint-disable @typescript-eslint/no-unused-vars */
import "./SignUpModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackLogo from "@/assets/svg/EzTrackLogo";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";
import Input from "@/components/input/Input";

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
                    <Button
                        className="signup_modal__upload"
                        onClick={() => {}}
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
