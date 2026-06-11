"use client";
import { axiosClient, CONSTANTS, Error, useQuery, Loading } from "@/exports";

const Page = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: [CONSTANTS.LMS_DETAILS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.LMS_DETAILS);
      return data;
    },
  });

  const content = [
    { name: "Courses", count: data?.courses },
    { name: "Lessons", count: data?.lessons },
    { name: "Students", count: data?.users },
    { name: "Resumes", count: data?.resumes },
  ];

  return (
    <>
      {isError && <Error />}
      {isPending && <Loading />}

      <div className="my-grid text-center w-full my-border shadow-2xl rounded-full p-4">
        {content.map(({ name, count }) => (
          <p className="text-gradient text-xl" key={name}>
            {name} = {count}
          </p>
        ))}
      </div>
    </>
  );
};

export default Page;
