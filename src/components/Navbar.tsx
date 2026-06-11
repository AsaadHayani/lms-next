import { ThemeSwitcher } from "@/exports";
import Link from "next/link";

const Navbar = () => (
  <header className="bg-gradient">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
      <Link className="block" href="/">
        <h2 className="text-2xl font-bold text-white">LMS Platform</h2>
      </Link>
      <ThemeSwitcher />
    </div>
  </header>
);

export default Navbar;
