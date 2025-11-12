import "./SignUpSuccessModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

type SignUpSuccessModalProps = {
    onLogin: () => void;
};

const SignUpSuccessModal: React.FC<SignUpSuccessModalProps> = ({ onLogin }) => {
    return (
        <Modal>
            <h1 className="success_modal__header">
                Welcome to
                <EzTrackHeader className="success_modal__header--logo" />
            </h1>
            <p className="success_modal__description">
                You have successfully made an EZTrack account!
            </p>
            <p className="success_modal__description--new_line">
                A confirmation email will be sent to you shortly.
            </p>
            <Button
                className="success_modal__login_button"
                onClick={onLogin}
                type={ButtonType.PRIMARY_BLUE}
            >
                Go to Login
            </Button>
        </Modal>
    );
};

export default SignUpSuccessModal;
