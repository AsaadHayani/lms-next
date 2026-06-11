"use client";
import {
  Form,
  Label,
  Input,
  Textarea,
  Select,
  InputFile,
  Button,
  axiosClient,
  CONSTANTS,
  RadioButton,
  Checkbox,
  Error,
  Loading,
  toast,
  useMutation,
  useQuery,
  useQueryClient,
} from "@/exports";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";

interface CourseProps {
  name: string;
  description: string;
  user_id: string;
  image: File | null;
  is_new: boolean;
  is_favorite: boolean;
  price: number;
  discount: number;
  rating: number;
  lessons: string[];
}

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState<CourseProps>({
    name: "",
    description: "",
    user_id: "",
    is_new: true,
    image: null,
    is_favorite: false,
    price: 0,
    discount: 0,
    rating: 0,
    lessons: [],
  });

  const { data, isPending, isError } = useQuery<
    { _id: string; name: string }[]
  >({
    queryKey: [CONSTANTS.STUDENTS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.STUDENTS);
      return data;
    },
  });

  const lessons = useQuery<{ _id: string; name: string }[]>({
    queryKey: [CONSTANTS.LESSONS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.LESSONS);
      return data;
    },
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

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setForm((prev) => ({
        ...prev,
        image: e.target.files![0],
      }));
    }
  };

  const handleLessonChange = (lessonId: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      lessons: checked
        ? [...prev.lessons, lessonId]
        : prev.lessons.filter((id) => id !== lessonId),
    }));
  };

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await axiosClient.post(CONSTANTS.COURSES, formData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.FAVORITES],
      });
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.COURSES],
      });
      toast.success("Course created successfully");
      router.push("/dashboard/all-courses");
    },
    onError: () => toast.error("Something went wrong"),
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("user_id", form.user_id);
    formData.append("is_new", String(form.is_new));
    formData.append("is_favorite", String(form.is_favorite));
    formData.append("price", String(form.price));
    formData.append("discount", String(form.discount));
    formData.append("rating", String(form.rating));

    form.lessons.forEach((lessonId) => {
      formData.append("lessons[]", lessonId);
    });

    if (form.image) {
      formData.append("file", form.image);
    }

    mutation.mutate(formData);
  };

  return (
    <>
      {(isError || lessons.isError) && <Error />}
      {(isPending || lessons.isPending) && <Loading />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Name" htmlFor="name" />
        <Input
          type="text"
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <Label text="Description" htmlFor="description" />
        <Textarea value={form.description} onChange={handleChange} />

        <Label text="Choose Student" />
        <Select name="user_id" value={form.user_id} onChange={handleChange}>
          <option value="" disabled>
            Choose student
          </option>
          {data?.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </Select>

        <Label text="Lessons" />
        <div className="gap-2 flex items-center justify-evenly flex-wrap">
          {lessons.data?.map(({ _id, name }) => (
            <Checkbox
              key={_id}
              label={name}
              name="lessons"
              checked={form.lessons.includes(_id)}
              onChange={(e) => handleLessonChange(_id, e.target.checked)}
            />
          ))}
        </div>

        <Label text="Is New" htmlFor="is_new" isCentered />
        <RadioButton
          check1={form.is_new}
          onChange1={handleChange}
          check2={!form.is_new}
          onChange2={handleChange}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label text="Price" htmlFor="price" />
            <Input
              type="number"
              placeholder="Price"
              name="price"
              value={form.price}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Discount" htmlFor="discount" />
            <Input
              type="number"
              placeholder="Discount"
              name="discount"
              value={form.discount}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label text="Rating" htmlFor="rating" />
            <Input
              type="number"
              placeholder="Rating"
              name="rating"
              value={form.rating}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label text="Image (jpg, jpeg, png, gif, webp)" />
            <InputFile onChange={handleFileChange} />
          </div>
        </div>

        <Label text="Is Favorite" isCentered />
        <RadioButton
          name1="is_favorite"
          label1="Favorite"
          check1={form.is_favorite}
          onChange1={handleChange}
          check2={!form.is_favorite}
          name2="is_favorite"
          label2="Not Favorite"
          onChange2={handleChange}
        />

        <Button text="Create Course" isPending={mutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
