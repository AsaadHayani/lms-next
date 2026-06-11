"use client";
import {
  RadioButton,
  Form,
  Label,
  Input,
  Select,
  Button,
  axiosClient,
  CONSTANTS,
  useMutation,
  toast,
} from "@/exports";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

interface StudentProps {
  name: string;
  email: string;
  password: string;
  is_active: boolean;
  mark: number;
  role: string;
}

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState<StudentProps>({
    name: "",
    email: "",
    password: "",
    is_active: true,
    mark: 1,
    role: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "radio"
          ? value === "true"
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

  const mutation = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post(CONSTANTS.STUDENTS, form);
      return data;
    },
    onSuccess: () => {
      toast.success("Student created successfully");
      router.push("/dashboard/all-students");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutation.mutate();
  };

  return (
    <Form handleSubmit={handleSubmit}>
      <Label text="Name" htmlFor="name" />
      <Input
        type="text"
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      <Label text="Email Address" htmlFor="email" />
      <Input
        type="email"
        placeholder="Email Address"
        name="email"
        value={form.email}
        onChange={handleChange}
      />

      <Label text="Password" htmlFor="password" />
      <Input
        type="password"
        placeholder="Password"
        name="password"
        value={form.password}
        onChange={handleChange}
      />

      <Label text="Choose Role" />
      <Select name="role" value={form.role} onChange={handleChange}>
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

      <Button text="Create Student" isPending={mutation.isPending} />
    </Form>
  );
};

export default Page;
