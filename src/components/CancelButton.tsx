import { X } from "lucide-react";

const CancelButton = ({ setOpen }: { setOpen: (isOpen: boolean) => void }) => (
  <button
    onClick={() => setOpen(false)}
    style={{ borderRadius: 50, padding: 5 }}
    className="absolute -top-1 -left-1 border-2 text-white bg-red-600"
  >
    <X size={18} />
  </button>
);

export default CancelButton;
