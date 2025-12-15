import "./Navbar.scss";
import { useState } from "react";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import ProfileModal from "@/components/navbar/components/ProfileModal";
import AuthService from "@/services/AuthService";
import { useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
    // state
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const navigate = useNavigate();

    // event handlers
    const handleRefresh = () => {
        window.location.reload();
    };

    const handleLogout = async () => {
        try{
            // Call AuthService to log out
            await AuthService.logout();
            localStorage.removeItem("eztrack_firebase_user");
            localStorage.removeItem("eztrack_neon_user");

            // Redirect to login
            navigate("/");
        } catch (error) {
            console.error("Logout error:", error);
        } 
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
                        onClick={() => handleLogout()}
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
