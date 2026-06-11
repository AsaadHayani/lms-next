import Link from "next/link";

const QuestionAuth = ({ isLogin }: { isLogin: boolean }) => (
  <p className="text-center text-gradient">
    {isLogin ? "Don't have an account?" : "Already have an account?"}
    {!isLogin ? (
      <Link href="/login" className="ms-2 font-bold underline">
        Login
      </Link>
    ) : (
      <Link href="/register" className="ms-2 font-bold underline">
        Register
      </Link>
    )}
  </p>
);

export default QuestionAuth;
