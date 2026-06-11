interface FormProps {
  children: React.ReactNode;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const Form = ({ children, handleSubmit }: FormProps) => (
  <form className="w-full space-y-4" onSubmit={handleSubmit}>
    {children}
  </form>
);

export default Form;
