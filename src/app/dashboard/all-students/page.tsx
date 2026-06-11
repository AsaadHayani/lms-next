"use client";
import {
  CONSTANTS,
  Context,
  IconBtn,
  useQuery,
  useMutation,
  NotFound,
  axiosClient,
  ModalStudent,
  toast,
  Error,
  Loading,
} from "@/exports";
import { useContext, useState } from "react";

interface StudentProps {
  _id: string;
  name: string;
  email: string;
  is_active: boolean;
  createdAt: string;
  mark: number;
  role: string;
}

const Page = () => {
  const [selectedStudent, setSelectedStudent] = useState<StudentProps | null>(
    null
  );
  const [openModal, setOpenModal] = useState<boolean>(false);

  const { data, isPending, isError, refetch } = useQuery<StudentProps[]>({
    queryKey: [CONSTANTS.STUDENTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.STUDENTS);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.STUDENTS}/${id}`),
    onSuccess: () => {
      setOpenModal(false);
      toast.success("Product deleted successfully");
      refetch();
    },
    onError: () => toast.error("Error deleting product"),
  });

  const context = useContext(Context);
  if (!context) return null;
  const { globalSearch } = context;
  const filteredStudents = data?.filter(({ name }: any) =>
    globalSearch === ""
      ? true
      : name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      {(isError || deleteMutation.isError) && <Error />}
      {(isPending || deleteMutation.isPending) && <Loading />}
      {data?.length === 0 && <NotFound />}
      {openModal && selectedStudent && (
        <ModalStudent
          student={selectedStudent!}
          handleDelete={() => deleteMutation.mutate(selectedStudent?._id!)}
          setOpen={setOpenModal}
        />
      )}

      <div className="table">
        <table>
          <thead className="text-gradient">
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents?.map((student: StudentProps) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td className={student.role === "admin" ? "text-gradient" : ""}>
                  {student.email}
                </td>
                <td>
                  <IconBtn
                    handleClick={() => {
                      setSelectedStudent(student);
                      setOpenModal(true);
                    }}
                    isDelete={false}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Page;
