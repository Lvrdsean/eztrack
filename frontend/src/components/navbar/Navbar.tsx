import "./Navbar.scss";
import { useState } from "react";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import ProfileModal from "@/components/navbar/components/ProfileModal";

const Navbar: React.FC = () => {
    // state
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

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
                <ProfileModal onClose={() => setIsProfileModalOpen(false)} />
            )}
        </>
    );
};

export default Navbar;
