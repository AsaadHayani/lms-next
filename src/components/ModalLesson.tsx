import { BtnLesson, LayoutModal, ModalInfo, ModalButton } from "@/exports";

interface LessonProps {
  _id: string;
  name: string;
  description: string;
  duration: number;
  is_done: boolean;
  rating: number;
  course_id: { name: string };
  user_id: { name: string };
  createdAt: string;
}

interface Props {
  lesson: LessonProps;
  handleDelete: () => void;
  setOpen: (isOpen: boolean) => void;
}

const ModalLesson = ({ lesson, handleDelete, setOpen }: Props) => (
  <LayoutModal setOpen={setOpen}>
    <p className="bg-gradient box-modal">
      {lesson.is_done ? "Done" : "Not done"}
    </p>
    <p className="text-3xl text-gradient">{lesson.name}</p>
    <ModalInfo label="Description" value={lesson.description} />

    <div className="grid grid-cols-2 gap-4">
      <ModalInfo label="Rating" value={lesson.rating} />
      <ModalInfo label="Duration" value={lesson.duration} />
    </div>
    <ModalInfo label="Course" value={lesson.course_id?.name} />

    <div className="flex justify-evenly">
      <ModalButton page="edit-lesson" _id={lesson._id} />
      <BtnLesson handleClick={handleDelete} />
    </div>

    <p className="text-modal">
      Created at: {lesson.createdAt.slice(0, 10)} & Created by:{" "}
      {lesson.user_id?.name}
    </p>
  </LayoutModal>
);

export default ModalLesson;
