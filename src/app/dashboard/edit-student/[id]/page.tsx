"use client";
import {
  CONSTANTS,
  Button,
  Error,
  Form,
  Input,
  Label,
  Loading,
  Select,
  axiosClient,
  RadioButton,
  useQuery,
  useMutation,
  toast,
} from "@/exports";
import { useParams, useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

interface StudentProps {
  name: string;
  email: string;
  is_active: boolean;
  mark: number;
  role: string;
}

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<StudentProps>({
    name: "",
    email: "",
    role: "student",
    is_active: false,
    mark: 0,
  });

  const { data, isPending, isError } = useQuery<StudentProps>({
    queryKey: [CONSTANTS.STUDENTS, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.STUDENTS}/${id}`);
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        email: data.email,
        role: data.role,
        mark: data.mark,
        is_active: data.is_active,
      });
    }
  }, [data]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "radio" ? value === "true" : value,
    }));
  };

  const mutation = useMutation({
    mutationFn: async () => {
      return axiosClient.put(`${CONSTANTS.STUDENTS}/${id}`, form);
    },
    onSuccess: () => {
      toast.success("Student updated successfully");
      router.push("/dashboard/all-students");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <>
      {isError && <Error />}
      {isPending && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Name" htmlFor="name" />
        <Input
          type="text"
          placeholder="Name"
          name="name"
          value={form.name || ""}
          onChange={handleChange}
        />

        <Label text="email" htmlFor="email" />
        <Input
          type="email"
          placeholder="Email"
          name="email"
          value={form.email || ""}
          onChange={handleChange}
        />

        <Label text="Choose Role" htmlFor="role" />
        <Select name="role" value={form.role || ""} onChange={handleChange}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </Select>

        <Label text="Is Active" isCentered />
        <RadioButton
          label1="Active"
          label2="Inactive"
          name1="is_active"
          name2="is_active"
          check1={form.is_active}
          check2={!form.is_active}
          onChange1={handleChange}
          onChange2={handleChange}
        />

        <Button text="Update Student" isPending={isPending} />
      </Form>
    </>
  );
};

export default Page;
