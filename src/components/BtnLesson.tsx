import { ShieldAlert, Trash2 } from "lucide-react";

interface Props {
  handleClick: () => void;
  isDelete?: boolean;
}

const BtnLesson = ({ handleClick, isDelete = true }: Props) => (
  <button
    onClick={handleClick}
    className={`${isDelete ? "bg-red-600" : "bg-blue-600"} text-white`}
    style={{ borderRadius: 5, paddingBlock: 7, paddingInline: 13 }}
  >
    {isDelete ? <Trash2 size={22} /> : <ShieldAlert size={22} />}
  </button>
);

export default BtnLesson;
