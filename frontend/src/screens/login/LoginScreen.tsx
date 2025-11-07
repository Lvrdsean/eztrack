import "./LoginScreen.scss";
import EzTrack from "../../assets/svg/EzTrack";
import Button from "../../components/button/Button";
import { ButtonType } from "../../types/Button";

const Login = () => {
    return (
        <div className="login__screen">
            <div className="login__modal">
                <EzTrack />
                <div className="login__input_container">
                    <p>Username</p>
                    <input type="text" />
                    <p>Password</p>
                    <input type="password" />
                    <Button
                        className="login__forgot_password_button"
                        onClick={() => {}}
                        type={ButtonType.LINK}
                    >
                        Forgot password?
                    </Button>
                </div>
                <Button
                    className="login__login_button"
                    onClick={() => {}}
                    type={ButtonType.PRIMARY_BLUE}
                >
                    Login
                </Button>
                <div className="login__account_container">
                    <p>Don't have an account?</p>
                    <Button onClick={() => {}} type={ButtonType.LINK}>
                        Sign up
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Login;
