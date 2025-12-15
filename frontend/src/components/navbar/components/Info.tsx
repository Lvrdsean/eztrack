import "./Info.scss";
import Mail from "@/assets/svg/Mail";
import Phone from "@/assets/svg/Phone";
import { getNeonProfile } from "@/localStorage";
import { useEffect } from "react";

type InfoProps = {
    name?: string;
    position?: string;
    email?: string;
    phoneNumber?: string;
};

const Info: React.FC<InfoProps> = ({ name, position, email, phoneNumber }) => {
    const user = getNeonProfile();

    useEffect(() => {
        if (user) {
            // You can set default values based on the user object if needed
            console.log(user);
        }   
    }, [user]);

    return (
        <div className="info__container">
            <h1 className="info__name">{name}John Doe</h1>
            <h2 className="info__position">{position}Software Engineer</h2>
            <div className="info__contact_container">
                <Mail />
                <p className="info__contact">{email}lq4QH@example.com</p>
                <Phone />
                <p className="info__contact">{phoneNumber}(123) 456-7890</p>
            </div>
        </div>
    );
};

export default Info;
