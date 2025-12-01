import "./ForgotPasswordModal.scss";
import Modal from "@/components/modal/Modal";
import Input from "@/components/input/Input";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

type ForgotPasswordModalProps = {
    email: string;
    setEmail: (v: string) => void;
    onSendLink: () => void;
};

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
    email,
    setEmail,
    onSendLink,
}) => {
    // event handlers
    const handleSendLink = () => {
        if (email.trim() !== "") {
            onSendLink();
        }
    };

    return (
        <Modal>
            <h1 className="forgot_modal__header">Forgot Password?</h1>
            <p className="forgot_modal__description">
                Enter the email associated with your account to reset your
                password.
            </p>
            <div className="forgot_modal__input_container">
                <Input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <Button
                className="forgot_modal__send_link_button"
                onClick={handleSendLink}
                type={ButtonType.PRIMARY_BLUE}
            >
                Send Link
            </Button>
        </Modal>
    );
};

export default ForgotPasswordModal;
