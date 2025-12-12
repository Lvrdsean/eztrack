import "./AddApplicationSuccessModal.scss";
import Modal from "@/components/modal/Modal";

type AddApplicationSuccessModalProps = {
    onClose: () => void;
};

const AddApplicationSuccessModal: React.FC<AddApplicationSuccessModalProps> = ({
    onClose,
}) => {
    return (
        <Modal
            className="success_modal"
            outsideClickClose={true}
            onClose={onClose}
        >
            <h1 className="success_modal__header">Add Application</h1>
            <p className="success_modal__description">
                You have successfully added a new job! Check your dashboard to
                view your updated list of applications.
            </p>
        </Modal>
    );
};

export default AddApplicationSuccessModal;
