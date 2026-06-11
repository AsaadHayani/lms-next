interface InputProps {
  type: string;
  placeholder: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
}

const Input = ({
  type,
  placeholder,
  name,
  value,
  onChange,
  required = true,
  disabled = false,
  min = 0,
  max = 100,
}: InputProps) => (
  <input
    type={type}
    placeholder={placeholder}
    name={name}
    id={name}
    value={value}
    disabled={disabled}
    onChange={onChange}
    className="w-full"
    required={required}
    min={min}
    max={max}
  />
);

export default Input;
