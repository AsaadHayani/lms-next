"use client";
import BtnLesson from "@/components/BtnLesson";
import {
  CONSTANTS,
  Context,
  useQuery,
  useMutation,
  NotFound,
  axiosClient,
  ModalLesson,
  toast,
  Loading,
  Error,
} from "@/exports";
import { Check, User, X } from "lucide-react";
import { useContext, useState } from "react";

interface LessonProps {
  _id: string;
  name: string;
  description: string;
  video: string;
  is_done: boolean;
  duration: number;
  rating: number;
  course_id: { name: string };
  user_id: { name: string };
  createdAt: string;
}

const Page = () => {
  const [selectedLesson, setSelectedLesson] = useState<LessonProps | null>(
    null
  );
  const [openModal, setOpenModal] = useState<boolean>(false);

  const { data, isPending, isError, refetch } = useQuery<LessonProps[]>({
    queryKey: [CONSTANTS.LESSONS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.LESSONS);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.LESSONS}/${id}`),
    onSuccess: () => {
      toast.success("Product deleted successfully");
      setOpenModal(false);
      refetch();
    },
    onError: () => toast.error("Error deleting product"),
  });

  const mutation = useMutation({
    mutationFn: async ({ _id, is_done }: { _id: string; is_done: boolean }) => {
      const { data } = await axiosClient.patch(`${CONSTANTS.LESSONS}/${_id}`, {
        is_done: !is_done,
      });

      return data;
    },
    onSuccess: () => refetch(),
  });

  const context = useContext(Context);
  if (!context) return null;
  const { globalSearch } = context;
  const filteredLessons = data?.filter(({ name }: LessonProps) =>
    globalSearch === ""
      ? true
      : name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      {(isError || deleteMutation.isError || mutation.isError) && <Error />}
      {(isPending || deleteMutation.isPending || mutation.isPending) && (
        <Loading />
      )}
      {data?.length === 0 && <NotFound />}
      {openModal && selectedLesson && (
        <ModalLesson
          lesson={selectedLesson!}
          handleDelete={() => deleteMutation.mutate(selectedLesson?._id!)}
          setOpen={setOpenModal}
        />
      )}

      <div className="my-grid">
        {filteredLessons?.map((lesson: LessonProps) => (
          <div
            key={lesson._id}
            className="space-y-3 scale-in my-border rounded-md"
          >
            <video
              controls
              preload="metadata"
              className="rounded-md h-30 object-cover w-full"
            >
              <source src={lesson.video} type="video/mp4" />
            </video>

            <div className="px-2 text-center">
              <div className="font-bold uppercase mb-1">{lesson.name}</div>
              <div className="flex gap-1 items-center justify-between text-xs">
                <div className="flex justify-center items-center gap-1">
                  <User className="text-lime-600" size={22} />
                  <span className="line-clamp-1">{lesson.user_id?.name}</span>
                </div>

                <div
                  onClick={() =>
                    mutation.mutate({
                      _id: lesson._id,
                      is_done: lesson.is_done,
                    })
                  }
                  className="flex items-center gap-1 cursor-pointer underline"
                >
                  {lesson.is_done ? (
                    <Check className="text-lime-600" size={22} />
                  ) : (
                    <X className="text-red-600" size={22} />
                  )}
                  {lesson.is_done ? "Done" : "Not done"}
                </div>
              </div>
            </div>

            <div className="text-center">
              <BtnLesson
                handleClick={() => {
                  setSelectedLesson(lesson);
                  setOpenModal(true);
                }}
                isDelete={false}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;
