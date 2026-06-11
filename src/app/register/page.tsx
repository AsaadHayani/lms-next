"use client";
import {
  useMutation,
  Input,
  LayoutAuth,
  toast,
  COOKIES,
  axiosClient,
  CONSTANTS,
} from "@/exports";
import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

const Page = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post(CONSTANTS.REGISTER, form);
      return data;
    },
    onSuccess: (data) => {
      COOKIES.set("Bearer", data.token, { path: "/" });
      window.location.href = "/dashboard";
      toast.success("Account created successfully");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (
      form.name === "" ||
      form.email === "" ||
      form.password.length < 8 ||
      form.password !== form.password_confirmation
    ) {
      return;
    }
    mutate();
  };

  return (
    <LayoutAuth
      handleSubmit={handleSubmit}
      isPending={isPending}
      isLogin={false}
    >
      <Input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleFormChange}
      />
      <Input
        type="email"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={handleFormChange}
      />
      <Input
        type="password"
        placeholder="Password"
        name="password"
        value={form.password}
        onChange={handleFormChange}
      />
      <Input
        type="password"
        placeholder="Confirm Password"
        name="password_confirmation"
        value={form.password_confirmation}
        onChange={handleFormChange}
      />
    </LayoutAuth>
  );
};

export default Page;
