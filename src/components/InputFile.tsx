interface InputFileProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputFile = ({ onChange }: InputFileProps) => (
  <input type="file" onChange={onChange} className="w-full" />
);

export default InputFile;
