"use client";
import {
  axiosClient,
  CONSTANTS,
  Button,
  Error,
  Form,
  Input,
  InputFile,
  Label,
  Loading,
  Select,
  toast,
  useMutation,
  useQuery,
} from "@/exports";
import { useParams, useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";

interface ResumeProps {
  skills: number;
  job_title: string;
  certificate: string;
  facebook: string;
  linkedin: string;
  github: string;
  website: string;
  resume: File | null;
  user_id: string;
}

const Page = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<ResumeProps>({
    skills: 0,
    job_title: "",
    certificate: "",
    facebook: "",
    linkedin: "",
    github: "",
    website: "",
    resume: null,
    user_id: "",
  });

  const { data, isError, isPending } = useQuery<ResumeProps>({
    queryKey: [CONSTANTS.RESUMES],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.RESUMES}/${id}`);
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

  useEffect(() => {
    if (data) {
      setForm(() => ({
        job_title: data.job_title,
        certificate: data.certificate,
        facebook: data.facebook,
        linkedin: data.linkedin,
        github: data.github,
        website: data.website,
        skills: data.skills,
        resume: null,
        user_id: data.user_id,
      }));
    }
  }, [data]);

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
        resume: e.target.files![0],
      }));
    }
  };

  const mutation = useMutation({
    mutationFn: async (formData: FormData) => {
      axiosClient.put(`${CONSTANTS.RESUMES}/${id}`, formData);
      return data;
    },
    onSuccess: () => {
      toast.success("Resume updated successfully");
      router.push("/dashboard/all-resumes");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("certificate", form.certificate);
    formData.append("user_id", form.user_id);
    formData.append("skills", String(form.skills));
    formData.append("job_title", form.job_title);
    formData.append("facebook", form.facebook);
    formData.append("github", form.github);
    formData.append("linkedin", form.linkedin);
    formData.append("website", form.website);

    if (form.resume) formData.append("file", form.resume);

    mutation.mutate(formData);
  };

  return (
    <>
      {(isError || students.isError) && <Error />}
      {(isPending || students.isLoading) && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Choose Student" />
        <Select
          name="user_id"
          value={form.user_id || ""}
          onChange={handleChange}
        >
          <option value="" disabled>
            Choose Student
          </option>
          {students.data?.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </Select>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label text="Job Title" htmlFor="job_title" />
            <Input
              type="text"
              placeholder="Job Title"
              name="job_title"
              value={form.job_title || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Certificate" htmlFor="certificate" />
            <Input
              type="text"
              placeholder="Certificate"
              name="certificate"
              value={form.certificate || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Facebook Link" htmlFor="facebook" />
            <Input
              type="url"
              placeholder="Facebook Link"
              name="facebook"
              value={form.facebook || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Github Link" htmlFor="github" />
            <Input
              type="url"
              placeholder="Github Link"
              name="github"
              value={form.github || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Linkedin Link" htmlFor="linkedin" />
            <Input
              type="url"
              placeholder="Linkedin Link"
              name="linkedin"
              value={form.linkedin || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Your Website" htmlFor="website" />
            <Input
              type="url"
              placeholder="Your Website"
              name="website"
              value={form.website || ""}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Skills" htmlFor="skills" />
            <Input
              type="number"
              placeholder="Skills"
              name="skills"
              value={form.skills ?? 0}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Resume File (PDF, Word)" />
            <InputFile onChange={handleFileChange} />
          </div>
        </div>
        <Button text="Edit Resume" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
