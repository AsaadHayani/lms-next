import { ModalInfo, BtnLesson, LayoutModal, ModalButton } from "@/exports";

interface StudentProps {
  _id: string;
  name: string;
  email: string;
  is_active: boolean;
  createdAt: string;
  mark: number;
  role: string;
}

interface ModalStudentProps {
  student: StudentProps;
  handleDelete: () => void;
  setOpen: (isOpen: boolean) => void;
}

const ModalStudent = ({
  student,
  handleDelete,
  setOpen,
}: ModalStudentProps) => (
  <LayoutModal setOpen={setOpen}>
    <p className="bg-gradient box-modal">
      {student.is_active ? "Active" : "Inactive"}
    </p>

    <p className="text-3xl text-gradient">{student.name}</p>

    <ModalInfo label="Email" value={student.email} />

    <div className="grid grid-cols-2 gap-4">
      <ModalInfo label="Role" value={student.role.toUpperCase()} />
      <ModalInfo label="Mark" value={student.mark} />
    </div>

    <div className="flex justify-evenly">
      <ModalButton page="edit-student" _id={student._id} />
      <BtnLesson handleClick={handleDelete} />
    </div>

    <p className="text-modal">
      Created at: {student.createdAt.slice(0, 10)} & Role: {student.role}
    </p>
  </LayoutModal>
);

export default ModalStudent;
