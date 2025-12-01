import "./Input.scss";

type InputProps = {
    className?: string;
    label?: string;
    type: React.InputHTMLAttributes<HTMLInputElement>["type"];
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isRequired?: boolean;
};

const Input: React.FC<InputProps> = ({
    className,
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    isRequired,
}) => {
    return (
        <div className={`input ${className}`}>
            <label>{label}</label>
            {isRequired ? (
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    required
                />
            ) : (
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                />
            )}
        </div>
    );
};

export default Input;
