"use client";
import {
  axiosClient,
  CONSTANTS,
  Form,
  Label,
  Input,
  Select,
  RadioButton,
  Button,
  Error,
  Loading,
  useMutation,
  useQuery,
  toast,
} from "@/exports";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";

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
    mark: 0,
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

  const { data, isPending, isError } = useQuery<StudentProps>({
    queryKey: [CONSTANTS.ME],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.ME);
      return data;
    },
  });

  useEffect(() => {
    if (data) {
      setForm((prev) => ({
        ...prev,
        name: data.name,
        email: data.email,
        role: data.role,
        mark: data.mark,
        is_active: data.is_active,
      }));
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.put(CONSTANTS.PROFILE, form);
      return data;
    },
    onSuccess: () => {
      toast.success(" Profile updated successfully");
      router.refresh();
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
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

        <Label text="Email Address" htmlFor="email" />
        <Input
          type="email"
          placeholder="Email Address"
          name="email"
          value={form.email || ""}
          disabled={true}
          onChange={handleChange}
        />

        <Label text="Password" htmlFor="password" />
        <Input
          type="password"
          placeholder="Password"
          name="password"
          required={false}
          value={form.password || ""}
          onChange={handleChange}
        />

        <Label text="Mark" htmlFor="mark" />
        <Input
          type="number"
          placeholder="Mark"
          name="mark"
          value={form.mark ?? 0}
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
          check1={form.is_active}
          check2={!form.is_active}
          name1="is_active"
          name2="is_active"
          onChange1={handleChange}
          onChange2={handleChange}
        />

        <Button text="Update  Profile" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
