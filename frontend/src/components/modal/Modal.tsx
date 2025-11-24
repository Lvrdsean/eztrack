import { ReactNode } from "react";
import "./Modal.scss";

type ModalProps = {
    children: ReactNode;
    className?: string;
    onClose?: () => void;
    outsideClickClose?: boolean;
};

const Modal: React.FC<ModalProps> = ({
    children,
    className,
    onClose,
    outsideClickClose,
}) => {
    // event handlers
    const handleClose = () => {
        if (outsideClickClose && onClose) {
            onClose();
        }
    };

    const stopPropagation = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <div className="modal__overlay" onClick={handleClose}>
            <div
                className={`modal__container ${className}`}
                onClick={stopPropagation}
            >
                {children}
            </div>
        </div>
    );
};

export default Modal;
