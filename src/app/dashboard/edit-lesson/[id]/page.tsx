"use client";
import {
  CONSTANTS,
  Button,
  Error,
  Form,
  Input,
  InputFile,
  Label,
  Loading,
  Select,
  Textarea,
  axiosClient,
  RadioButton,
  useQuery,
  useMutation,
  toast,
} from "@/exports";
import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

interface LessonForm {
  name: string;
  description: string;
  video: string;
  user_id: string;
  course_id: string;
  is_done: boolean;
}

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<LessonForm>({
    name: "",
    description: "",
    video: "",
    user_id: "",
    course_id: "",
    is_done: false,
  });
  const [video, setVideo] = useState<File | null>(null);

  const { data, isPending, isError } = useQuery<LessonForm>({
    queryKey: [CONSTANTS.LESSONS, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.LESSONS}/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        description: data.description,
        video: data.video,
        user_id: data.user_id,
        course_id: data.course_id,
        is_done: data.is_done,
      });
    }
  }, [data]);

  const courses = useQuery<{ _id: string; name: string }[]>({
    queryKey: [CONSTANTS.COURSES],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.COURSES);
      return data;
    },
  });

  const students = useQuery<{ _id: string; name: string }[]>({
    queryKey: [CONSTANTS.STUDENTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.STUDENTS);
      return data;
    },
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "radio" ? value === "true" : value,
    }));
  };

  const mutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("user_id", form.user_id);
      formData.append("course_id", form.course_id);
      formData.append("is_done", String(form.is_done));

      if (video) {
        formData.append("file", video);
      }

      return axiosClient.put(`${CONSTANTS.LESSONS}/${id}`, formData);
    },
    onSuccess: () => {
      toast.success("Lesson updated successfully");
      router.push("/dashboard/all-lessons");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <>
      {(isError || courses.isError || students.isError) && <Error />}
      {(isPending || courses.isPending || students.isPending) && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Name" htmlFor="name" />
        <Input
          type="text"
          placeholder="Name"
          name="name"
          value={form.name || ""}
          onChange={handleChange}
        />

        <Label text="Description" htmlFor="description" />
        <Textarea value={form.description || ""} onChange={handleChange} />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label text="Choose Student" htmlFor="user_id" />
            <Select
              name="user_id"
              value={form.user_id || ""}
              onChange={handleChange}
            >
              {students.data?.map(({ _id, name }) => (
                <option key={_id} value={_id}>
                  {name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label text="Choose Course" />
            <Select
              name="course_id"
              value={form.course_id || ""}
              onChange={handleChange}
            >
              {courses.data?.map(({ _id, name }) => (
                <option key={_id} value={_id}>
                  {name}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Label text="Is Done" isCentered />
        <RadioButton
          label1="Done"
          label2="Not done"
          name1="is_done"
          name2="is_done"
          check1={form?.is_done}
          check2={!form?.is_done}
          onChange1={handleChange}
          onChange2={handleChange}
        />

        <Label text="Video (mp4, wav, avi, mkv, webm)" />
        <InputFile
          onChange={(e) => {
            if (e.target.files?.[0]) {
              setVideo(e.target.files[0]);
            }
          }}
        />
        <video
          controls
          preload="metadata"
          className="rounded-md object-cover my-border"
        >
          <source src={data?.video} type="video/mp4" />
        </video>

        <Button text="Update Lesson" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
