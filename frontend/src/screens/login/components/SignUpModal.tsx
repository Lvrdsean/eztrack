import "./SignUpModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackLogo from "@/assets/svg/EzTrackLogo";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";
import Input from "@/components/input/Input";

type SignUpModalProps = {
    onSuccess: () => void;
    onLogin: () => void;
};

const SignUpModal: React.FC<SignUpModalProps> = ({ onSuccess, onLogin }) => {
    return (
        <Modal className="signup_modal">
            <EzTrackLogo className="signup_modal__logo" />
            <div className="signup_modal__input_container">
                <Input
                    className="signup_modal__input"
                    label="First Name"
                    type="text"
                    placeholder="First Name"
                />
                <Input
                    className="signup_modal__input"
                    label="Last Name"
                    type="text"
                    placeholder="Last Name"
                />
                <Input
                    className="signup_modal__input"
                    label="Username"
                    type="text"
                    placeholder="Username"
                />
                <Input
                    className="signup_modal__input"
                    label="Password"
                    type="password"
                    placeholder="Password"
                />
                <Input
                    className="signup_modal__input"
                    label="Position"
                    type="text"
                    placeholder="Position"
                />
                <Input
                    className="signup_modal__input"
                    label="Phone Number"
                    type="tel"
                    placeholder="Phone Number"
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
                    <Button onClick={() => {}} type={ButtonType.LINK}>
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
                onClick={onSuccess}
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
