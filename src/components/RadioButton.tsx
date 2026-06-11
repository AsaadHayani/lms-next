interface RadioCourseProps {
  check1: boolean;
  name1?: string;
  label1?: string;
  onChange1: (e: React.ChangeEvent<HTMLInputElement>) => void;
  check2: boolean;
  name2?: string;
  label2?: string;
  onChange2: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RadioButton = ({
  check1,
  onChange1,
  name1 = "is_new",
  label1 = "New",
  check2,
  onChange2,
  name2 = "is_new",
  label2 = "Old",
}: RadioCourseProps) => (
  <div className="flex items-center justify-evenly">
    <label className="radio">
      <input
        type="radio"
        name={name1}
        value="true"
        checked={check1}
        onChange={onChange1}
      />
      {label1}
    </label>
    <label className="radio">
      <input
        type="radio"
        name={name2}
        value="false"
        checked={check2}
        onChange={onChange2}
      />
      {label2}
    </label>
  </div>
);

export default RadioButton;
