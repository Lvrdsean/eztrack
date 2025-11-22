import "./Profile.scss";
import ProfileIcon from "@/assets/svg/ProfileIcon";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Upload from "@/assets/svg/Upload";

type ProfileProps = {
    uploadOnClick: () => void;
};

const Profile: React.FC<ProfileProps> = ({ uploadOnClick }) => {
    return (
        <div className="profile__container">
            <h1 className="profile__header">Your Profile</h1>
            <ProfileIcon className="profile__pfp" />
            <Button onClick={uploadOnClick} type={ButtonType.TRANSPARENT}>
                <Upload />
            </Button>
        </div>
    );
};

export default Profile;
