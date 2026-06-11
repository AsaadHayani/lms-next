import { LayoutModal } from "@/exports";

interface ModalDeleteProps {
  name: string | null;
  setOpen: (isOpen: boolean) => void;
  handleDelete: () => void;
}

const ModalDelete = ({ name, setOpen, handleDelete }: ModalDeleteProps) => (
  <LayoutModal setOpen={setOpen}>
    <p className="text-3xl text-gradient">Do you want to delete "{name}"?</p>

    <button
      onClick={() => {
        handleDelete();
        setOpen(false);
      }}
      className="bg-red-600 text-white"
    >
      Delete
    </button>
  </LayoutModal>
);

export default ModalDelete;
