"use client";
import {
  CONSTANTS,
  axiosClient,
  Error,
  Loading,
  Form,
  RadioButton,
  Label,
  Input,
  Textarea,
  Select,
  InputFile,
  Button,
  toast,
  useMutation,
  useQuery,
} from "@/exports";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

interface LessonProps {
  name: string;
  description: string;
  video: File | null;
  duration: number;
  course_id: string;
  user_id: string;
}

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState<LessonProps>({
    name: "",
    description: "",
    video: null,
    duration: 1,
    course_id: "",
    user_id: "",
  });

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
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setForm((prev) => ({
        ...prev,
        video: e.target.files![0],
      }));
    }
  };

  const mutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await axiosClient.post(CONSTANTS.LESSONS, formData);
      return data;
    },
    onSuccess: () => {
      toast.success("Lesson created successfully");
      router.push("/dashboard/all-lessons");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("user_id", form.user_id);
    formData.append("duration", String(form.duration));
    formData.append("course_id", form.course_id);

    if (form.video) {
      formData.append("file", form.video);
    }

    mutation.mutate(formData);
  };

  return (
    <>
      {(courses.isError || students.isError) && <Error />}
      {(courses.isPending || students.isPending) && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Name" htmlFor="name" />
        <Input
          type="text"
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <Label text="Description" />
        <Textarea value={form.description} onChange={handleChange} />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label text="Choose Course" />
            <Select
              name="course_id"
              value={form.course_id}
              onChange={handleChange}
            >
              <option value="" disabled>
                Choose Course
              </option>
              {courses.data?.map(({ _id, name }) => (
                <option key={_id} value={_id}>
                  {name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label text="Choose Student" />
            <Select name="user_id" value={form.user_id} onChange={handleChange}>
              <option value="" disabled>
                Choose Student
              </option>
              {students.data?.map(({ _id, name }) => (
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
          check1={false}
          check2={true}
          onChange1={() => {}}
          onChange2={() => {}}
        />

        <Label text="Video (mp4, wav, avi, mkv, webm)" />
        <InputFile onChange={handleFileChange} />

        <Button text="Create Lesson" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
