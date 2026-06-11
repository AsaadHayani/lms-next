import { ShieldAlert, Trash2 } from "lucide-react";

interface Props {
  handleClick: () => void;
  isDelete?: boolean;
}

const RoundButton = ({ handleClick, isDelete = true }: Props) => (
  <button
    onClick={handleClick}
    className={`${
      isDelete ? "bg-red-600 bottom-0" : "bg-blue-600 top-0"
    } absolute right-0 text-white`}
    style={{ borderRadius: 5, padding: 10 }}
  >
    {isDelete ? <Trash2 size={20} /> : <ShieldAlert size={20} />}
  </button>
);

export default RoundButton;
