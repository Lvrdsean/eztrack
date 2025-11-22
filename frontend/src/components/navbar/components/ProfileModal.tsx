import "./ProfileModal.scss";
import { useState } from "react";
import Modal from "@/components/modal/Modal";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";
import Mail from "@/assets/svg/Mail";
import Phone from "@/assets/svg/Phone";
import Plus from "@/assets/svg/Plus";
import Eye from "@/assets/svg/Eye";

type ProfileModalProps = {
    onClose: () => void;
};

const ProfileModal: React.FC<ProfileModalProps> = ({ onClose }) => {
    // state
    const [isAddCredentialClick, setIsAddCredentialClick] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <Modal
            className="profile_modal__modal"
            outsideClickClose={true}
            onClose={onClose}
        >
            <div className="profile_modal__profile">
                <h1 className="profile_modal__header">Your Profile</h1>
                <ProfileIcon className="profile_modal__profile_pic" />
                <Button onClick={() => {}} type={ButtonType.TRANSPARENT}>
                    <Upload />
                </Button>
            </div>
            <div className="profile_modal__info">
                <h1 className="profile_modal__name">John Doe</h1>
                <h2 className="profile_modal__position">Software Engineer</h2>
                <div className="profile_modal__contact">
                    <Mail />
                    <p className="profile_modal__contact_info">
                        lq4QH@example.com
                    </p>
                    <Phone />
                    <p className="profile_modal__contact_info">
                        (123) 456-7890
                    </p>
                </div>
                <div className="profile_modal__content">
                    <div className="profile_modal__resumes">
                        <h2 className="profile_modal__title">Resumes</h2>
                        <div className="profile_modal__resume_top_table">
                            <p className="profile_modal__table_title">Date</p>
                            <p className="profile_modal__table_title">
                                File Name
                            </p>
                        </div>
                        <div className="profile_modal__resume_mid_table">
                            <p className="profile_modal__table_content">
                                01/01/2023
                            </p>
                            <p className="profile_modal__table_content">
                                resume.pdf
                            </p>
                        </div>
                        <div className="profile_modal__resume_bottom_table">
                            <p className="profile_modal__table_content">
                                01/01/2023
                            </p>
                            <p className="profile_modal__table_content">
                                resume.pdf
                            </p>
                        </div>
                    </div>
                    <div className="profile_modal__credentials">
                        <div className="profile_modal__credentials_title_container">
                            <h2 className="profile_modal__title">
                                Credentials
                            </h2>
                            <Button
                                onClick={() =>
                                    setIsAddCredentialClick(
                                        !isAddCredentialClick
                                    )
                                }
                                type={ButtonType.TRANSPARENT}
                            >
                                <Plus />
                            </Button>
                        </div>
                        <div className="profile_modal__credentials_top_table">
                            <p className="profile_modal__table_title">
                                Company Name
                            </p>
                            <p className="profile_modal__table_title">
                                Username
                            </p>
                            <p className="profile_modal__table_title">
                                Password
                            </p>
                            <p className="profile_modal__table_title">
                                Log in Link
                            </p>
                        </div>
                        <div className="profile_modal__credentials_mid_table">
                            <p className="profile_modal__table_content">
                                Starbucks
                            </p>
                            <p className="profile_modal__table_content">
                                resume.pdf
                            </p>
                            <div className="profile_modal__password_container">
                                <input
                                    className="profile_modal__password"
                                    type={showPassword ? "text" : "password"}
                                    value="password1234567890"
                                    readOnly
                                />
                                <Button
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    type={ButtonType.TRANSPARENT}
                                >
                                    <Eye />
                                </Button>
                            </div>
                            <Button
                                className="profile_modal__link_button"
                                onClick={() => {}}
                                type={ButtonType.LINK}
                            >
                                Link
                            </Button>
                        </div>
                        <div className="profile_modal__credentials_bottom_table">
                            <p className="profile_modal__table_content">
                                The Walt Disney Company
                            </p>
                            <p className="profile_modal__table_content">
                                resume.pdf
                            </p>
                            <div className="profile_modal__password_container">
                                <input
                                    className="profile_modal__password"
                                    type={showPassword ? "text" : "password"}
                                    value="password1234567890"
                                    readOnly
                                />
                                <Button
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    type={ButtonType.TRANSPARENT}
                                >
                                    <Eye />
                                </Button>
                            </div>
                            <Button
                                className="profile_modal__link_button"
                                onClick={() => {}}
                                type={ButtonType.LINK}
                            >
                                Link
                            </Button>
                        </div>
                    </div>
                    {isAddCredentialClick && (
                        <div className="profile_modal__add_credentials">
                            <div className="profile_modal__field">
                                <p>Company Name</p>
                                <input type="text" placeholder="Company Name" />
                            </div>
                            <div className="profile_modal__field">
                                <p>Username</p>
                                <input type="text" placeholder="Username" />
                            </div>
                            <div className="profile_modal__field">
                                <p>Password</p>
                                <input type="password" placeholder="Password" />
                            </div>
                            <Button
                                className="profile_modal__add_credentials_button"
                                onClick={() => {}}
                                type={ButtonType.PRIMARY_BLUE}
                            >
                                Add
                            </Button>
                        </div>
                    )}
                    <div className="profile_modal__archived">
                        <h2 className="profile_modal__title">
                            Archived Applications
                        </h2>
                        <div className="profile_modal__archived_top_table">
                            <p className="profile_modal__table_title">Date</p>
                            <p className="profile_modal__table_title">
                                Application Name
                            </p>
                        </div>
                        <div className="profile_modal__archived_mid_table">
                            <p className="profile_modal__table_content">
                                01/01/2023
                            </p>
                            <p className="profile_modal__table_content">
                                Buzzfeed - Associate Software Engineer
                            </p>
                        </div>
                        <div className="profile_modal__archived_bottom_table">
                            <p className="profile_modal__table_content">
                                01/01/2023
                            </p>
                            <p className="profile_modal__table_content">
                                Airbnb - Fullstack Engineer
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default ProfileModal;
