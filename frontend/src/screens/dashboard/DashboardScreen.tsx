import ProfileIcon from "@/assets/svg/ProfileIcon";
import "./DashboardScreen.scss";
import EzTrackHeader from "@/assets/svg/EzTrackHeader";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

const DashboardScreen = () => {
    return (
        <div className="dashboard__screen">
            <div className="dashboard__nav_container">
                <EzTrackHeader />
                <div className="dashboard__login_container">
                    <div className="dashboard__profile_icon_container">
                        <Button
                            onClick={() => {}}
                            type={ButtonType.TRANSPARENT}
                        >
                            <ProfileIcon />
                        </Button>
                    </div>
                    <Button
                        className="dashboard__login_button"
                        onClick={() => {}}
                        type={ButtonType.TRANSPARENT}
                    >
                        Log in
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default DashboardScreen;
