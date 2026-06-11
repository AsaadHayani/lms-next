"use client";
import {
  CONSTANTS,
  Context,
  Error,
  Loading,
  useQuery,
  useMutation,
  NotFound,
  ModalDelete,
  axiosClient,
  ModalCourse,
  RoundButton,
  toast,
  useQueryClient,
} from "@/exports";
import { Heart, User } from "lucide-react";
import Image from "next/image";
import { useContext, useState } from "react";

interface CourseProps {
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

const Page = () => {
  const [selectedCourse, setSelectedCourse] = useState<CourseProps>();
  const [favorite, setFavorite] = useState<{
    _id: string;
    is_favorite: boolean;
  }>();
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [openDetails, setOpenDetails] = useState<boolean>(false);

  const { data, isPending, isError, refetch } = useQuery<CourseProps[]>({
    queryKey: [CONSTANTS.COURSES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.COURSES);
      return data;
    },
  });

  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.COURSES}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.FAVORITES],
      });
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.COURSES],
      });
      toast.success("Product deleted successfully");
    },
    onError: () => toast.error("Error deleting product"),
  });

  const mutation = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.patch(
        `${CONSTANTS.COURSES}/${favorite?._id}`,
        {
          is_favorite: !favorite?.is_favorite,
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.FAVORITES],
      });

      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.COURSES],
      });
    },
    onError: () => toast.error("Error updating product"),
  });

  const context = useContext(Context);
  if (!context) return null;
  const { globalSearch } = context;
  const filteredCourses = data?.filter(({ name }: CourseProps) =>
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
      {openDelete && (
        <ModalDelete
          name={selectedCourse?.name!}
          setOpen={setOpenDelete}
          handleDelete={() => deleteMutation.mutate(selectedCourse?._id!)}
        />
      )}
      {openDetails && selectedCourse && (
        <ModalCourse course={selectedCourse!} setOpen={setOpenDetails} />
      )}

      <div className="space-y-4 w-full">
        {filteredCourses?.map((course: CourseProps) => (
          <div
            key={course._id}
            className="relative my-border rounded-md scale-in"
          >
            <RoundButton
              handleClick={() => {
                setSelectedCourse(course);
                setOpenDelete(true);
              }}
            />
            <RoundButton
              handleClick={() => {
                setSelectedCourse(course);
                setOpenDetails(true);
              }}
              isDelete={false}
            />

            <div className="flex items-start gap-4 p-4">
              <Image
                width={100}
                height={100}
                alt={course.name}
                src={course.image}
                className="img"
              />

              <div className="space-y-2">
                <p className="text-lg">{course.name}</p>
                <p className="text-sm line-clamp-1">{course.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <User className="text-lime-600" size={22} />
                    {course.user_id?.name}
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart
                      className="text-lime-600 cursor-pointer"
                      fill={course.is_favorite ? "lime" : "none"}
                      size={22}
                      onClick={() => {
                        setFavorite({
                          _id: course._id,
                          is_favorite: course.is_favorite,
                        });
                        mutation.mutate();
                      }}
                    />
                  </div>
                  <span className="text-sm">{course.price}$</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Page;
