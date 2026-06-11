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
  Checkbox,
  toast,
  useMutation,
  useQuery,
  NotFound,
  RadioButton,
  useQueryClient,
} from "@/exports";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, ChangeEvent, FormEvent } from "react";

interface CourseProps {
  name: string;
  description: string;
  image: string;
  is_new: boolean;
  is_favorite: boolean;
  user_id: string;
  price: number;
  discount: number;
  rating: number;
  lessons: string[];
}

const Page = () => {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const { data, isPending, isError } = useQuery<CourseProps>({
    queryKey: [CONSTANTS.COURSES, id],
    queryFn: async () => {
      const { data } = await axiosClient.get(`${CONSTANTS.COURSES}/${id}`);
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

  const lessons = useQuery<{ _id: string; name: string }[]>({
    queryKey: [CONSTANTS.LESSONS],
    queryFn: async () => {
      const { data } = await axiosClient.get(CONSTANTS.LESSONS);
      return data;
    },
  });

  const [form, setForm] = useState<Partial<CourseProps>>({});
  const [image, setImage] = useState<File>(new File([], ""));

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        description: data.description,
        image: data.image,
        is_new: data.is_new,
        is_favorite: data.is_favorite,
        price: data.price,
        discount: data.discount,
        rating: data.rating,
        user_id: data.user_id,
        lessons: data.lessons.map((lesson: any) =>
          typeof lesson === "string" ? lesson : lesson._id
        ),
      });
    }
  }, [data]);

  const queryClient = useQueryClient();
  const updateMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();

      formData.append("name", form.name || "");
      formData.append("description", form.description || "");
      formData.append("user_id", form.user_id || "");
      formData.append("is_favorite", String(form.is_favorite));
      formData.append("is_new", String(form.is_new));
      formData.append("price", String(form.price));
      if (form.discount != undefined)
        formData.append("discount", String(form.discount));
      if (form.rating != undefined)
        formData.append("rating", String(form.rating));

      form.lessons?.forEach((lessonId) => {
        formData.append("lessons[]", lessonId);
      });

      formData.append("file", image);

      await axiosClient.put(`${CONSTANTS.COURSES}/${id}`, formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.FAVORITES],
      });
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.COURSES],
      });
      toast.success("Course updated successfully");
      router.push("/dashboard/all-courses");
    },
    onError: () => toast.error("Failed to update course"),
  });

  const handleFormChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleLessonChange = (lessonId: string, checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      lessons: checked
        ? [...(prev.lessons || []), lessonId]
        : (prev.lessons || []).filter((id) => id !== lessonId),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateMutation.mutate();
  };

  if (!data || !students.data || !lessons.data) return null;

  return (
    <>
      {(isError || students.isError || lessons.isError) && <Error />}
      {(isPending || students.isPending || lessons.isPending) && <Loading />}
      {(!data || !students.data || !lessons.data) && <NotFound />}

      <Form handleSubmit={handleSubmit}>
        <Label text="Name" htmlFor="name" />
        <Input
          type="text"
          placeholder="Name"
          name="name"
          value={form.name || ""}
          onChange={handleFormChange}
        />

        <Label text="Description" htmlFor="description" />
        <Textarea value={form.description || ""} onChange={handleFormChange} />

        <Label text="Choose Student" />
        <Select
          name="user_id"
          value={form.user_id || ""}
          onChange={handleFormChange}
        >
          {students.data?.map(({ _id, name }) => (
            <option key={_id} value={_id}>
              {name}
            </option>
          ))}
        </Select>

        <Label text="Lessons" />
        <div className="gap-3 flex items-center justify-evenly flex-wrap">
          {lessons.data?.map(({ _id, name }) => (
            <Checkbox
              key={_id}
              label={name}
              name="lessons"
              checked={form.lessons?.includes(_id)}
              onChange={(e) => handleLessonChange(_id, e.target.checked)}
            />
          ))}
        </div>

        <Label text="Is New" htmlFor="is_new" isCentered />
        <RadioButton
          check1={form.is_new === true}
          onChange1={handleFormChange}
          check2={!form.is_new}
          onChange2={handleFormChange}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label text="Price" htmlFor="price" />
            <Input
              type="number"
              placeholder="Price"
              name="price"
              value={form.price || 0}
              onChange={handleFormChange}
            />
          </div>
          <div>
            <Label text="Discount" htmlFor="discount" />
            <Input
              type="number"
              placeholder="Discount"
              name="discount"
              value={form.discount || 0}
              onChange={handleFormChange}
            />
          </div>
          <div>
            <Label text="Image (jpg, jpeg, png, gif, webp)" />
            <InputFile onChange={handleImageChange} />
            <Image
              width={100}
              height={100}
              alt={data!.name}
              src={data.image}
              className="img"
            />
          </div>
          <div>
            <Label text="Rating" htmlFor="rating" />
            <Input
              type="number"
              placeholder="Rating"
              name="rating"
              value={form.rating || 0}
              onChange={handleFormChange}
            />
          </div>
        </div>

        <Label text="Is Favorite" isCentered />
        <RadioButton
          name1="is_favorite"
          label1="Favorite"
          check1={form.is_favorite === true}
          onChange1={handleFormChange}
          check2={!form.is_favorite}
          name2="is_favorite"
          label2="Not Favorite"
          onChange2={handleFormChange}
        />

        <Button text="Update Course" isPending={updateMutation.isPending} />
      </Form>
    </>
  );
};

export default Page;
