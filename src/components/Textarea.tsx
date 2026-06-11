interface TextareaProps {
  name?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
}

const Textarea = ({
  name = "description",
  value,
  onChange,
  required = true,
}: TextareaProps) => (
  <textarea
    name={name}
    value={value}
    onChange={onChange}
    placeholder="Description"
    id={name}
    className="w-full"
    required={required}
  />
);

export default Textarea;
