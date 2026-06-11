"use client";
import {
  ModalResume,
  CONSTANTS,
  Context,
  Error,
  Loading,
  NotFound,
  axiosClient,
  IconBtn,
  toast,
  useQuery,
  useMutation,
} from "@/exports";
import { useContext, useState } from "react";

interface ResumeProps {
  _id: string;
  skills: number;
  job_title: string;
  certificate: string;
  facebook: string;
  linkedin: string;
  github: string;
  website: string;
  resume: string;
  user_id: { name: string };
}

const Page = () => {
  const [selectedResume, setSelectedResume] = useState<ResumeProps | null>(
    null
  );
  const [openModal, setOpenModal] = useState<boolean>(false);

  const { data, isPending, isError, refetch } = useQuery<ResumeProps[]>({
    queryKey: [CONSTANTS.RESUMES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.RESUMES);
      return data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) =>
      await axiosClient.delete(`${CONSTANTS.RESUMES}/${id}`),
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
  const filteredResumes = data?.filter(
    ({ job_title, user_id }: ResumeProps) =>
      job_title.toLowerCase().includes(globalSearch.toLowerCase()) ||
      user_id.name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <>
      {(isError || deleteMutation.isError) && <Error />}
      {(isPending || deleteMutation.isPending) && <Loading />}
      {data?.length === 0 && <NotFound />}
      {openModal && selectedResume && (
        <ModalResume
          resume={selectedResume!}
          handleDelete={() => deleteMutation.mutate(selectedResume?._id!)}
          setOpen={setOpenModal}
        />
      )}

      <div className="table">
        <table>
          <thead className="text-gradient">
            <tr>
              <th>Student Name</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {filteredResumes?.map((resume: ResumeProps) => (
              <tr key={resume._id}>
                <td>{resume.user_id.name}</td>
                <td>
                  <IconBtn
                    handleClick={() => {
                      setSelectedResume(resume);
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
