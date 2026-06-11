import { CancelButton } from "@/exports";

interface ModalDeleteProps {
  children: React.ReactNode;
  setOpen: (isOpen: boolean) => void;
}

const LayoutModal = ({ setOpen, children }: ModalDeleteProps) => (
  <div
    onClick={() => setOpen(false)}
    className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-4/5 bg-slate-100 dark:bg-slate-900 p-6 rounded-md space-y-5 text-center"
    >
      <CancelButton setOpen={setOpen} />

      {children}
    </div>
  </div>
);

export default LayoutModal;
