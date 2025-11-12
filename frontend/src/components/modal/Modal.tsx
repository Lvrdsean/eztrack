import { ReactNode } from "react";
import "./Modal.scss";

type ModalProps = {
    children: ReactNode;
    className?: string;
};

const Modal: React.FC<ModalProps> = ({ children, className }) => {
    return <div className={`modal__container ${className}`}>{children}</div>;
};

export default Modal;
