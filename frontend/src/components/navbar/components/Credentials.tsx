import "./Credentials.scss";
import { useState } from "react";
import Table from "@/components/navbar/components/Table";
import { TableType, TableRow } from "@/types/Table";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Plus from "@/assets/svg/Plus";
import Eye from "@/assets/svg/Eye";

type CredentialsProps = {
    companyName?: string;
    username?: string;
    password?: string;
};

const Credentials: React.FC<CredentialsProps> = ({
    companyName,
    username,
    password,
}) => {
    // state
    const [isAddCredentialClick, setIsAddCredentialClick] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <div className="credentials__container">
                <div className="credentials__credentials_header_container">
                    <h2 className="credentials__header">Credentials</h2>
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
                    <p className="credentials__label">Company Name</p>
                    <p className="credentials__label">Username</p>
                    <p className="credentials__label">Password</p>
                    <p className="credentials__label">Log in Link</p>
                </Table>
                <Table type={TableType.CREDENTIAL} row={TableRow.MIDDLE}>
                    <p className="credentials__content">
                        {companyName}Starbucks
                    </p>
                    <p className="credentials__content">{username}john_doe</p>
                    <div className="credentials__password_container">
                        <input
                            className="credentials__password"
                            type={showPassword ? "text" : "password"}
                            value={password || "password1234567890"}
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
                        className="credentials__link_button"
                        onClick={() => {}}
                        type={ButtonType.LINK}
                    >
                        Link
                    </Button>
                </Table>
                <Table type={TableType.CREDENTIAL} row={TableRow.BOTTOM}>
                    <p className="credentials__content">
                        {companyName}The Walt Disney Company
                    </p>
                    <p className="credentials__content">{username}jane_doe</p>
                    <div className="credentials__password_container">
                        <input
                            className="credentials__password"
                            type={showPassword ? "text" : "password"}
                            value={password || "password1234567890"}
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
                        className="credentials__link_button"
                        onClick={() => {}}
                        type={ButtonType.LINK}
                    >
                        Link
                    </Button>
                </Table>
            </div>
            {isAddCredentialClick && (
                <div className="credentials__add_credentials_container">
                    <div className="credentials__field">
                        <p>Company Name</p>
                        <input type="text" placeholder="Company Name" />
                    </div>
                    <div className="credentials__field">
                        <p>Username</p>
                        <input type="text" placeholder="Username" />
                    </div>
                    <div className="credentials__field">
                        <p>Password</p>
                        <input type="password" placeholder="Password" />
                    </div>
                    <Button
                        className="credentials__add_credentials_button"
                        onClick={() => {}}
                        type={ButtonType.PRIMARY_BLUE}
                    >
                        Add
                    </Button>
                </div>
            )}
        </>
    );
};

export default Credentials;
