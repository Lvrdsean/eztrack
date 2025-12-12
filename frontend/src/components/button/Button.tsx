import { ButtonType } from "../../types/Button";
import { ReactNode } from "react";
import "./Button.scss";

type ButtonProps = {
    type: ButtonType;
    onClick: (e?: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
    children: ReactNode;
    className?: string;
};

const Button: React.FC<ButtonProps> = ({
    type,
    onClick,
    children,
    className,
}) => {
    // helper functions
    const getClassName = () => {
        let newClassName = "button";

        switch (type) {
            case ButtonType.PRIMARY:
                newClassName += " button--primary";
                break;
            case ButtonType.BLUE:
                newClassName += " button--blue";
                break;
            case ButtonType.ALTERNATE_BLUE:
                newClassName += " button--alternate_blue";
                break;
            case ButtonType.GRAY:
                newClassName += " button--gray";
                break;
            case ButtonType.INDIGO:
                newClassName += " button--indigo";
                break;
            case ButtonType.SECONDARY:
                newClassName += " button--secondary";
                break;
            case ButtonType.LINK:
                newClassName += " button--link";
                break;
            case ButtonType.TRANSPARENT:
                newClassName += " button--transparent";
                break;
        }

        if (className) {
            newClassName += " " + className;
        }

        return newClassName;
    };

    return (
        <button
            className={getClassName()}
            onClick={(e) => {
                e.preventDefault();
                if (onClick) onClick(e);
            }}
        >
            {children}
        </button>
    );
};

export default Button;
