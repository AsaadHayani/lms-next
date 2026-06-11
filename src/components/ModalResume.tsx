import { Download } from "lucide-react";
import { BtnLesson, LayoutModal, ModalButton, ModalInfo } from "@/exports";

interface ResumeProps {
  _id: string;
  skills: number;
  job_title: string;
  certificate: string;
  facebook: string;
  linkedin: string;
  github: string;
  website: string;
  resume: string;
  user_id: { name: string };
}

interface ModalResumeProps {
  resume: ResumeProps;
  handleDelete: () => void;
  setOpen: (isOpen: boolean) => void;
}

const ModalResume = ({ resume, handleDelete, setOpen }: ModalResumeProps) => (
  <LayoutModal setOpen={setOpen}>
    <p className="bg-gradient box-modal">Skills: {resume.skills}</p>
    <p className="text-3xl text-gradient">{resume.user_id.name}</p>

    <div className="grid grid-cols-2 gap-4">
      <ModalInfo label="Job Title" value={resume.job_title} />
      <ModalInfo label="Certificate" value={resume.certificate} />
      <ModalInfo label="Facebook" value={resume.facebook} />
      <ModalInfo label="Linked in" value={resume.linkedin} />
      <ModalInfo label="Github" value={resume.github} />
      <ModalInfo label="Website" value={resume.website} />
    </div>

    <div className="flex justify-evenly">
      <ModalButton page="edit-resume" _id={resume._id} />
      <BtnLesson handleClick={handleDelete} />
      <a
        href={resume.resume}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="my-btn bg-gradient text-white"
      >
        <Download size={24} />
      </a>
    </div>
  </LayoutModal>
);

export default ModalResume;
