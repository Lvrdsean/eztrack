import "./AddApplicationModal.scss";
import Modal from "@/components/modal/Modal";
import Input from "@/components/input/Input";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

type AddApplicationModalProps = {
    jobLink: string;
    setJobLink: React.Dispatch<React.SetStateAction<string>>;
    onSuccess: () => void;
    onClose: () => void;
};

const AddApplicationModal: React.FC<AddApplicationModalProps> = ({
    jobLink,
    setJobLink,
    onSuccess,
    onClose,
}) => {
    return (
        <Modal
            className="add_application_modal"
            outsideClickClose={true}
            onClose={onClose}
        >
            <h1 className="add_application_modal__header">Add Application</h1>
            <p className="add_application_modal__description">
                Paste a link to a job below to add to your application.
            </p>
            <div className="add_application_modal__input_container">
                <Input
                    type="url"
                    placeholder="Link"
                    value={jobLink}
                    onChange={(e) => setJobLink(e.target.value)}
                    isRequired
                />
            </div>
            <Button
                className="add_application_modal__add_application_button"
                onClick={onSuccess}
                type={ButtonType.BLUE}
            >
                Add Job
            </Button>
        </Modal>
    );
};

export default AddApplicationModal;
