import { ShieldAlert, Trash2 } from "lucide-react";

interface Props {
  handleClick: () => void;
  isDelete?: boolean;
}

const IconBtn = ({ handleClick, isDelete = true }: Props) => (
  <button
    onClick={handleClick}
    className={`${isDelete ? "text-red-600" : "text-blue-600"} border-2`}
    style={{ borderRadius: 50, padding: 10 }}
  >
    {isDelete ? <Trash2 /> : <ShieldAlert />}
  </button>
);

export default IconBtn;
