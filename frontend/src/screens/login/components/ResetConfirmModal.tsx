import "./ResetConfirmModal.scss";
import Modal from "@/components/modal/Modal";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

type ResetConfirmModalProps = {
    onLogin: () => void;
};

const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({ onLogin }) => {
    return (
        <Modal>
            <h1 className="reset_modal__header">Forgot Password?</h1>
            <p className="reset_modal__description">
                A link to reset your password has been sent to your email.
            </p>
            <Button
                className="reset_modal__login_button"
                onClick={onLogin}
                type={ButtonType.PRIMARY_BLUE}
            >
                Go to Login
            </Button>
        </Modal>
    );
};

export default ResetConfirmModal;
