/* eslint-disable @typescript-eslint/no-unused-vars */
import "./SignUpModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackLogo from "@/assets/svg/EzTrackLogo";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";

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
        <Modal>
            <EzTrackLogo className="signup_modal__logo" />
            <div className="signup_modal__input_container">
                <div className="signup_modal__field">
                    <p>First Name</p>
                    <input 
                        type="text" 
                        placeholder="First Name"
                        value={values.firstName}
                        onChange={(e) => setters.setFirstName(e.target.value)} 
                    />
                </div>
                <div className="signup_modal__field">
                    <p>Last Name</p>
                    <input 
                        type="text" 
                        placeholder="Last Name" 
                        value={values.lastName}
                        onChange={(e) => setters.setLastName(e.target.value)}
                    />
                </div>
                <div className="signup_modal__field">
                    <p>Email</p>
                    <input 
                        type="text" 
                        placeholder="Email" 
                        value={values.email}
                        onChange={(e) => setters.setEmail(e.target.value)}
                    />
                </div>
                <div className="signup_modal__field">
                    <p>Password</p>
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={values.password}
                        onChange={(e) => setters.setPassword(e.target.value)}
                    />
                </div>
                <div className="signup_modal__field">
                    <p>Position</p>
                    <input 
                        type="text" 
                        placeholder="Position" 
                        value={values.position}
                        onChange={(e) => setters.setPosition(e.target.value)}
                    />
                </div>
                <div className="signup_modal__field">
                    <p>Phone Number</p>
                    <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        value={values.phoneNumber}
                        onChange={(e) => setters.setPhoneNumber(e.target.value)}
                    />
                </div>
            </div>

            <div className="signup_modal__upload_container">
                <div className="signup_modal__field--upload">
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

                <div className="signup_modal__field--upload">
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
                type={ButtonType.PRIMARY_BLUE}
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
