interface CheckboxProps {
  label: string;
  name: string;
  value?: any;
  checked?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox = ({ label, name, value, checked, onChange }: CheckboxProps) => (
  <label className="checkbox">
    <input
      type="checkbox"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
    />
    {label}
  </label>
);

export default Checkbox;
