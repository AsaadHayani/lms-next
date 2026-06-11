interface SelectProps {
  value: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  children: React.ReactNode;
}

const Select = ({
  value,
  onChange,
  name,
  required = true,
  children,
}: SelectProps) => (
  <select
    className="w-full"
    value={value}
    name={name}
    onChange={onChange}
    required={required}
  >
    {children}
  </select>
);

export default Select;
