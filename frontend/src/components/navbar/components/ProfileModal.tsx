import "./ProfileModal.scss";
import Modal from "@/components/modal/Modal";
import Profile from "@/components/navbar/components/Profile";
import Info from "@/components/navbar/components/Info";
import Resumes from "@/components/navbar/components/Resumes";
import Credentials from "@/components/navbar/components/Credentials";
import Archived from "@/components/navbar/components/Archived";

type ProfileModalProps = {
    onClose: () => void;
};

const ProfileModal: React.FC<ProfileModalProps> = ({ onClose }) => {
    return (
        <Modal
            className="profile_modal__container"
            outsideClickClose={true}
            onClose={onClose}
        >
            <Profile uploadOnClick={() => {}} />
            <Info />
            <div className="profile_modal__content">
                <Resumes />
                <Credentials />
                <Archived />
            </div>
        </Modal>
    );
};

export default ProfileModal;
