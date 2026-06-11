import { Button, QuestionAuth } from "@/exports";

interface LayoutAuthProps {
  children: React.ReactNode;
  handleSubmit: (e: React.FormEvent) => void;
  isPending: boolean;
  isLogin: boolean;
}

const LayoutAuth = ({
  children,
  handleSubmit,
  isPending,
  isLogin,
}: LayoutAuthProps) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-full max-w-md my-border space-y-4 rounded-md p-6">
      <h2 className="text-4xl font-bold text-center text-gradient">
        {isLogin ? "Login" : "Create Account"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {children}
        <Button
          text={isLogin ? "Login" : "Create Account"}
          isPending={isPending}
        />
      </form>
      <QuestionAuth isLogin={isLogin} />
    </div>
  </div>
);

export default LayoutAuth;
