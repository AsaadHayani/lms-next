import { ModalButton, LayoutModal, ModalInfo } from "@/exports";

interface ModalCourseProps {
  _id: string;
  name: string;
  description: string;
  image: string;
  is_new: boolean;
  is_favorite: boolean;
  price: number;
  discount: number;
  rating: number;
  views: number;
  lessons: { name: string }[];
  user_id: { name: string };
  createdAt: string;
}

interface Props {
  course: ModalCourseProps;
  setOpen: (isOpen: boolean) => void;
}

const ModalCourse = ({ course, setOpen }: Props) => (
  <LayoutModal setOpen={setOpen}>
    <p className="box-modal bg-gradient">{course.is_new ? "New" : "Old"}</p>

    <p className="text-3xl text-gradient">{course.name}</p>

    <ModalInfo label="Description" value={course.description} />
    <div className="grid grid-cols-2 gap-4">
      <ModalInfo label="Price" value={`${course.price}$`} />
      <ModalInfo label="Discount" value={`${course.discount}$`} />
      <ModalInfo label="Rating" value={course.rating} />
      <ModalInfo label="Views" value={course.views} />
    </div>
    <ModalInfo
      label="Lessons"
      value={course.lessons.map((l) => l.name.toString()).join(", ")}
    />

    <div className="flex justify-evenly">
      <ModalButton page="edit-course" _id={course._id} />
    </div>

    <p className="text-modal">
      Created at: {course.createdAt.slice(0, 10)} & Created by:{" "}
      {course.user_id?.name}
    </p>
  </LayoutModal>
);

export default ModalCourse;
