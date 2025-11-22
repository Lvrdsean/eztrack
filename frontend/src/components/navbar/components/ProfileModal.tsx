import "./ProfileModal.scss";
import { useState } from "react";
import Modal from "@/components/modal/Modal";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Plus from "@/assets/svg/Plus";
import Eye from "@/assets/svg/Eye";
import Profile from "@/components/navbar/components/Profile";
import Info from "@/components/navbar/components/Info";
import Table from "@/components/navbar/components/Table";
import { TableRow, TableType } from "@/types/Table";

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
            <Profile uploadOnClick={() => {}} />
            <Info />
            <div className="profile_modal__content">
                <div className="profile_modal__resumes">
                    <h2 className="profile_modal__title">Resumes</h2>
                    <Table type={TableType.RESUME} row={TableRow.TOP}>
                        <p className="profile_modal__table_title">Date</p>
                        <p className="profile_modal__table_title">File Name</p>
                    </Table>
                    <Table type={TableType.RESUME} row={TableRow.MIDDLE}>
                        <p className="profile_modal__table_content">
                            01/24/2023
                        </p>
                        <p className="profile_modal__table_content">
                            John_Doe_Resume.pdf
                        </p>
                    </Table>
                    <Table type={TableType.RESUME} row={TableRow.BOTTOM}>
                        <p className="profile_modal__table_content">
                            05/16/2024
                        </p>
                        <p className="profile_modal__table_content">
                            Doe_Jane_Resume.pdf
                        </p>
                    </Table>
                </div>
                <div className="profile_modal__credentials">
                    <div className="profile_modal__credentials_title_container">
                        <h2 className="profile_modal__title">Credentials</h2>
                        <Button
                            onClick={() =>
                                setIsAddCredentialClick(!isAddCredentialClick)
                            }
                            type={ButtonType.TRANSPARENT}
                        >
                            <Plus />
                        </Button>
                    </div>
                    <Table type={TableType.CREDENTIAL} row={TableRow.TOP}>
                        <p className="profile_modal__table_title">
                            Company Name
                        </p>
                        <p className="profile_modal__table_title">Username</p>
                        <p className="profile_modal__table_title">Password</p>
                        <p className="profile_modal__table_title">
                            Log in Link
                        </p>
                    </Table>
                    <Table type={TableType.CREDENTIAL} row={TableRow.MIDDLE}>
                        <p className="profile_modal__table_content">
                            Starbucks
                        </p>
                        <p className="profile_modal__table_content">john_doe</p>
                        <div className="profile_modal__password_container">
                            <input
                                className="profile_modal__password"
                                type={showPassword ? "text" : "password"}
                                value="password1234567890"
                                readOnly
                            />
                            <Button
                                onClick={() => setShowPassword(!showPassword)}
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
                    </Table>
                    <Table type={TableType.CREDENTIAL} row={TableRow.BOTTOM}>
                        <p className="profile_modal__table_content">
                            The Walt Disney Company
                        </p>
                        <p className="profile_modal__table_content">jane_doe</p>
                        <div className="profile_modal__password_container">
                            <input
                                className="profile_modal__password"
                                type={showPassword ? "text" : "password"}
                                value="password1234567890"
                                readOnly
                            />
                            <Button
                                onClick={() => setShowPassword(!showPassword)}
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
                    </Table>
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
                    <Table type={TableType.ARCHIVED} row={TableRow.TOP}>
                        <p className="profile_modal__table_title">Date</p>
                        <p className="profile_modal__table_title">
                            Application Name
                        </p>
                    </Table>
                    <Table type={TableType.ARCHIVED} row={TableRow.MIDDLE}>
                        <p className="profile_modal__table_content">
                            09/30/2018
                        </p>
                        <p className="profile_modal__table_content">
                            Buzzfeed - Associate Software Engineer
                        </p>
                    </Table>
                    <Table type={TableType.ARCHIVED} row={TableRow.BOTTOM}>
                        <p className="profile_modal__table_content">
                            04/17/2019
                        </p>
                        <p className="profile_modal__table_content">
                            Airbnb - Fullstack Engineer
                        </p>
                    </Table>
                </div>
            </div>
        </Modal>
    );
};

export default ProfileModal;
