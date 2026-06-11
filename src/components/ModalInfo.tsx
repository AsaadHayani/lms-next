interface ModalInfoProps {
  label: string;
  value: string | number;
}

const ModalInfo = ({ label, value }: ModalInfoProps) => (
  <div className="bg-white dark:bg-slate-800 rounded-md p-3 text-center">
    <p className="text-lime-600">
      {label}: <b>{value}</b>
    </p>
  </div>
);

export default ModalInfo;
