interface ButtonProps {
  text: string;
  isPending: boolean;
}

const Button = ({ text, isPending }: ButtonProps) => (
  <button
    type="submit"
    disabled={isPending}
    className="w-full bg-gradient text-white"
  >
    {isPending ? "Loading..." : text}
  </button>
);

export default Button;
