import "./Navbar.scss";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import Modal from "@/components/modal/Modal";
import { useState } from "react";
import Upload from "@/assets/svg/Upload";
import Mail from "@/assets/svg/Mail";
import Phone from "@/assets/svg/Phone";
import Plus from "@/assets/svg/Plus";
import Eye from "@/assets/svg/Eye";

const Navbar: React.FC = () => {
    // state
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isAddCredentialClick, setIsAddCredentialClick] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // event handlers
    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <>
            <div className="navbar__container">
                <Button onClick={handleRefresh} type={ButtonType.TRANSPARENT}>
                    <EzTrackHeader />
                </Button>
                <div className="navbar__logout_container">
                    <div className="navbar__profile_icon_container">
                        <Button
                            onClick={() => setIsProfileModalOpen(true)}
                            type={ButtonType.TRANSPARENT}
                        >
                            <ProfileIcon />
                        </Button>
                    </div>
                    <Button
                        className="navbar__logout_button"
                        onClick={() => {}}
                        type={ButtonType.TRANSPARENT}
                    >
                        Log out
                    </Button>
                </div>
            </div>
            {isProfileModalOpen && (
                <Modal
                    className="navbar__profile_modal"
                    outsideClickClose={true}
                    onClose={() => setIsProfileModalOpen(false)}
                >
                    <div className="navbar__profile">
                        <h1 className="navbar__header">Your Profile</h1>
                        <ProfileIcon className="navbar__profile_pic" />
                        <Button
                            onClick={() => {}}
                            type={ButtonType.TRANSPARENT}
                        >
                            <Upload />
                        </Button>
                    </div>
                    <div className="navbar__info">
                        <h1 className="navbar__name">John Doe</h1>
                        <h2 className="navbar__position">Software Engineer</h2>
                        <div className="navbar__contact">
                            <Mail />
                            <p className="navbar__contact_info">
                                lq4QH@example.com
                            </p>
                            <Phone />
                            <p className="navbar__contact_info">
                                (123) 456-7890
                            </p>
                        </div>
                        <div className="navbar__content">
                            <div className="navbar__resumes">
                                <h2 className="navbar__title">Resumes</h2>
                                <div className="navbar__resume_top_table">
                                    <p className="navbar__table_title">Date</p>
                                    <p className="navbar__table_title">
                                        File Name
                                    </p>
                                </div>
                                <div className="navbar__resume_mid_table">
                                    <p className="navbar__table_content">
                                        01/01/2023
                                    </p>
                                    <p className="navbar__table_content">
                                        resume.pdf
                                    </p>
                                </div>
                                <div className="navbar__resume_bottom_table">
                                    <p className="navbar__table_content">
                                        01/01/2023
                                    </p>
                                    <p className="navbar__table_content">
                                        resume.pdf
                                    </p>
                                </div>
                            </div>
                            <div className="navbar__credentials">
                                <div className="navbar__credentials_title_container">
                                    <h2 className="navbar__title">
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
                                <div className="navbar__credentials_top_table">
                                    <p className="navbar__table_title">
                                        Company Name
                                    </p>
                                    <p className="navbar__table_title">
                                        Username
                                    </p>
                                    <p className="navbar__table_title">
                                        Password
                                    </p>
                                    <p className="navbar__table_title">
                                        Log in Link
                                    </p>
                                </div>
                                <div className="navbar__credentials_mid_table">
                                    <p className="navbar__table_content">
                                        Starbucks
                                    </p>
                                    <p className="navbar__table_content">
                                        resume.pdf
                                    </p>
                                    <div className="navbar__password_container">
                                        <input
                                            className="navbar__password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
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
                                        onClick={() => {}}
                                        type={ButtonType.LINK}
                                    >
                                        Link
                                    </Button>
                                </div>
                                <div className="navbar__credentials_bottom_table">
                                    <p className="navbar__table_content">
                                        The Walt Disney Company
                                    </p>
                                    <p className="navbar__table_content">
                                        resume.pdf
                                    </p>
                                    <div className="navbar__password_container">
                                        <input
                                            className="navbar__password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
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
                                        onClick={() => {}}
                                        type={ButtonType.LINK}
                                    >
                                        Link
                                    </Button>
                                </div>
                            </div>
                            {isAddCredentialClick && (
                                <div className="navbar__add_credentials">
                                    <div className="navbar__field">
                                        <p>Company Name</p>
                                        <input
                                            type="text"
                                            placeholder="Company Name"
                                        />
                                    </div>
                                    <div className="navbar__field">
                                        <p>Username</p>
                                        <input
                                            type="text"
                                            placeholder="Username"
                                        />
                                    </div>
                                    <div className="navbar__field">
                                        <p>Password</p>
                                        <input
                                            type="password"
                                            placeholder="Password"
                                        />
                                    </div>
                                    <Button
                                        className="navbar__add_credentials_button"
                                        onClick={() => {}}
                                        type={ButtonType.PRIMARY_BLUE}
                                    >
                                        Add
                                    </Button>
                                </div>
                            )}
                            <div className="navbar__archived">
                                <h2 className="navbar__title">
                                    Archived Applications
                                </h2>
                                <div className="navbar__archived_top_table">
                                    <p className="navbar__table_title">Date</p>
                                    <p className="navbar__table_title">
                                        Application Name
                                    </p>
                                </div>
                                <div className="navbar__archived_mid_table">
                                    <p className="navbar__table_content">
                                        01/01/2023
                                    </p>
                                    <p className="navbar__table_content">
                                        Buzzfeed - Associate Software Engineer
                                    </p>
                                </div>
                                <div className="navbar__archived_bottom_table">
                                    <p className="navbar__table_content">
                                        01/01/2023
                                    </p>
                                    <p className="navbar__table_content">
                                        Airbnb - Fullstack Engineer
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </>
    );
};

export default Navbar;
