import "./LoginModal.scss";
import Modal from "@/components/modal/Modal";
import EzTrackLogo from "@/assets/svg/EzTrackLogo";
import Input from "@/components/input/Input";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";

type LoginModalProps = {
    email: string;
    password: string;
    error: string | null;
    setEmail: (v: string) => void;
    setPassword: (v: string) => void;
    onLogin: (e: React.FormEvent) => void;
    onForgot: () => void;
    onSignup: () => void;
};

const LoginModal: React.FC<LoginModalProps> = ({
    email,
    password,
    error,
    setEmail,
    setPassword,
    onLogin: handleLogin,
    onForgot,
    onSignup,
}) => {
    return (
        <Modal>
            <EzTrackLogo />
            <div className="login_modal__input_container">
                <Input
                    className="login_modal__input"
                    label="Email"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    isRequired
                />
                <Input
                    className="login_modal__input"
                    label="Password"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    isRequired
                />
                <Button
                    className="login_modal__forgot_password_button"
                    onClick={onForgot}
                    type={ButtonType.LINK}
                >
                    Forgot password?
                </Button>
                {error && <p className="login_modal__error">{error}</p>}
            </div>
            <Button
                className="login_modal__login_button"
                onClick={() => handleLogin}
                type={ButtonType.PRIMARY_BLUE}
            >
                Login
            </Button>
            <div className="login_modal__account_container">
                <p>Don't have an account?</p>
                <Button onClick={onSignup} type={ButtonType.LINK}>
                    Sign up
                </Button>
            </div>
        </Modal>
    );
};

export default LoginModal;
