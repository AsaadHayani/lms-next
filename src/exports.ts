import Cookies from "universal-cookie";
import { toast } from "react-toastify";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export { default as AppWrapper } from "@/components/AppWrapper";
export { axiosClient } from "@/components/axiosClient";
export { default as BtnCourse } from "@/components/BtnCourse";
export { default as BtnLesson } from "@/components/BtnLesson";
export { default as Button } from "@/components/Button";
export { default as CancelButton } from "@/components/CancelButton";
export { default as Checkbox } from "@/components/Checkbox";
export { Context } from "@/components/Context";
export { default as Error } from "@/components/Error";
export { default as Footer } from "@/components/Footer";
export { default as Form } from "@/components/Form";
export { default as Hero } from "@/components/Hero";
export { default as IconBtn } from "@/components/IconBtn";
export { default as Input } from "@/components/Input";
export { default as InputFile } from "@/components/InputFile";
export { default as Label } from "@/components/Label";
export { default as Loading } from "@/components/Loading";
export { default as Select } from "@/components/Select";
export { default as Textarea } from "@/components/Textarea";
export { default as Navbar } from "@/components/Navbar";
export { default as SearchBar } from "@/components/SearchBar";
export { default as NotFound } from "@/components/NotFound";
export { default as ModalDelete } from "@/components/ModalDelete";
export { default as ModalCourse } from "@/components/ModalCourse";
export { default as ModalLesson } from "@/components/ModalLesson";
export { default as ModalStudent } from "@/components/ModalStudent";
export { default as ModalResume } from "@/components/ModalResume";
export { default as ModalInfo } from "@/components/ModalInfo";
export { default as ThemeSwitcher } from "@/components/ThemeSwitcher";
export { default as ListMenu } from "@/components/ListMenu";
export { default as ListButton } from "@/components/ListButton";
export { default as QuestionAuth } from "@/components/QuestionAuth";
export { default as LayoutAuth } from "@/components/LayoutAuth";
export { default as RoundButton } from "@/components/BtnCourse";
export { default as LayoutModal } from "@/components/LayoutModal";
export { default as NavDash } from "@/components/NavDash";
export { default as RadioButton } from "@/components/RadioButton";
export { default as ModalButton } from "@/components/ModalButton";

const COOKIES = new Cookies();
const CONSTANTS = {
  REGISTER: "register",
  LOGIN: "login",
  COURSES: "courses",
  LESSONS: "lessons",
  RESUMES: "resumes",
  STUDENTS: "users",
  LMS_DETAILS: "lms-details",
  PROFILE: "edit-profile",
  FAVORITES: "courses/fav",
  ME: "me",
};

export { COOKIES, CONSTANTS, toast, useQuery, useMutation, useQueryClient };
