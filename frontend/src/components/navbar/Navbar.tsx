import "./Navbar.scss";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import ProfileIcon from "@/assets/svg/ProfileIcon";

const Navbar: React.FC = () => {
    return (
        <div className="navbar__container">
            <EzTrackHeader />
            <div className="navbar__login_container">
                <div className="navbar__profile_icon_container">
                    <Button onClick={() => {}} type={ButtonType.TRANSPARENT}>
                        <ProfileIcon />
                    </Button>
                </div>
                <Button
                    className="navbar__login_button"
                    onClick={() => {}}
                    type={ButtonType.TRANSPARENT}
                >
                    Log in
                </Button>
            </div>
        </div>
    );
};

export default Navbar;
