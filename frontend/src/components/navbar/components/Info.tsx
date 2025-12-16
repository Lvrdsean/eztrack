/* eslint-disable @typescript-eslint/no-explicit-any */
import "./Info.scss";
import Mail from "@/assets/svg/Mail";
import Phone from "@/assets/svg/Phone";
import { getNeonProfile } from "@/localStorage";

const Info = () => {
    const user = getNeonProfile()[0];

    function formatPhoneNumber(value: any) {
        if (!value) return "";

        // remove all non-digits
        const digits = value.toString().replace(/\D/g, "");

        if (digits.length !== 10) return value; // or return ""

        const area = digits.slice(0, 3);
        const prefix = digits.slice(3, 6);
        const line = digits.slice(6);

        return `(${area}) ${prefix}-${line}`;
    }


    return (
        <div className="info__container">
            <h1 className="info__name">{user.first_name} {user.last_name}</h1>
            <h2 className="info__position">{user.position}</h2>
            <div className="info__contact_container">
                <Mail />
                <p className="info__contact">{user.email}</p>
                <Phone />
                <p className="info__contact">{formatPhoneNumber(user.phone_number)}</p>
            </div>
        </div>
    );
};

export default Info;
