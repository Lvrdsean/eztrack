import "./Input.scss";

type InputProps = {
    className?: string;
    label?: string;
    placeholder?: string;
    value?: string;
    isPassword?: boolean;
};

const Input: React.FC<InputProps> = ({
    className,
    label,
    placeholder,
    value,
    isPassword,
}) => {
    return (
        <div className={`input ${className}`}>
            <label>{label}</label>
            <input
                type={isPassword ? "password" : "text"}
                placeholder={placeholder}
                value={value}
            />
        </div>
    );
};

export default Input;
