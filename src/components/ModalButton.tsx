import { SquarePen } from "lucide-react";
import Link from "next/link";

interface ModalButtonProps {
  page: string;
  _id: string;
}

const ModalButton = ({ page, _id }: ModalButtonProps) => (
  <Link
    href={`/dashboard/${page}/${_id}`}
    className="my-btn bg-gradient text-white"
  >
    <SquarePen />
  </Link>
);

export default ModalButton;
