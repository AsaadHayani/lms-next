"use client";
import {
  axiosClient,
  LayoutAuth,
  toast,
  Input,
  CONSTANTS,
  COOKIES,
  useMutation,
} from "@/exports";
import { ChangeEvent, useState } from "react";

interface FormState {
  email: string;
  password: string;
}

const Page = () => {
  const [form, setForm] = useState<FormState>({
    email: "asaad@gmail.com",
    password: "123456789",
  });

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const { data } = await axiosClient.post(CONSTANTS.LOGIN, form);
      return data;
    },
    onSuccess: (data) => {
      COOKIES.set("Bearer", data.token);
      window.location.href = "/dashboard";
      toast.success("Login successfully");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) return;
    mutate();
  };

  return (
    <LayoutAuth
      handleSubmit={handleSubmit}
      isPending={isPending}
      isLogin={true}
    >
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
    </LayoutAuth>
  );
};

export default Page;
