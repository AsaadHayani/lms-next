interface LabelProps {
  text: string;
  htmlFor?: string;
  isCentered?: boolean;
}

const Label = ({ text, isCentered, htmlFor }: LabelProps) => (
  <label
    className={`block mb-1 ${isCentered ? "text-center" : ""}`}
    htmlFor={htmlFor}
  >
    {text}
  </label>
);

export default Label;
