"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Home,
  LogOut,
  SquarePlus,
  Users,
  UserPlus,
  SquareChevronLeft,
  SquareChevronRight,
  BookOpen,
  FilePlus,
  FileText,
  LayoutDashboard,
  LibraryBig,
  UserRoundPen,
} from "lucide-react";
import { Footer, COOKIES, SearchBar } from "@/exports";
import { usePathname } from "next/navigation";
import NavDash from "@/components/NavDash";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/", icon: Home },

    {
      name: "LMS Details",
      href: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      name: "All Courses",
      href: "/dashboard/all-courses",
      icon: LibraryBig,
    },

    {
      name: "Add Course",
      href: "/dashboard/add-course",
      icon: SquarePlus,
    },

    {
      name: "All Lessons",
      href: "/dashboard/all-lessons",
      icon: BookOpen,
    },

    {
      name: "Add Lesson",
      href: "/dashboard/add-lesson",
      icon: FilePlus,
    },

    {
      name: "All Students",
      href: "/dashboard/all-students",
      icon: Users,
    },

    {
      name: "Add Student",
      href: "/dashboard/add-student",
      icon: UserPlus,
    },

    {
      name: "All Resumes",
      href: "/dashboard/all-resumes",
      icon: FileText,
    },

    {
      name: "Add Resume",
      href: "/dashboard/add-resume",
      icon: FilePlus,
    },
  ];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      setOpen(mediaQuery.matches);
    };

    handleResize();

    mediaQuery.addEventListener("change", handleResize);

    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  return (
    <>
      <div className="flex">
        <aside
          className={`h-screen bg-gradient border-r border-white border-dashed transition-all duration-300 flex flex-col ${
            open ? "w-56" : "w-16"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white border-dashed">
            {open && (
              <h1 className="text-xl font-bold text-white">Dashboard</h1>
            )}
            <button onClick={() => setOpen(!open)}>
              {open ? (
                <SquareChevronLeft className="text-white cursor-pointer" />
              ) : (
                <SquareChevronRight className="text-white cursor-pointer" />
              )}
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 p-3 rounded-md text-white transition-all
                ${
                  active
                    ? "bg-linear-to-tl from-lime-500 via-green-600 to-emerald-700 shadow-md"
                    : "hover-bg"
                }
              `}
                >
                  <Icon size={20} />
                  {open && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Buttons */}
          <div className="border-t border-white border-dashed">
            <Link
              href="/dashboard/edit-profile"
              className={`flex items-center gap-3 p-3 rounded-lg text-white transition-all
                ${
                  pathname === "/dashboard/edit-profile"
                    ? "bg-linear-to-tl from-lime-500 via-green-600 to-emerald-700 shadow-md"
                    : "hover-bg"
                }
              `}
            >
              <UserRoundPen />
              {open && <span>My Profile</span>}
            </Link>
            <button
              className="p-2 flex items-center gap-3 w-full text-left text-white hover-bg rounded-md"
              onClick={() => {
                COOKIES.remove("Bearer");
                window.location.href = "/login";
              }}
            >
              <LogOut />
              {open && <span>Logout</span>}
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col h-screen">
          <NavDash />
          <div className="flex-1 overflow-auto p-4">
            <div className="min-h-[calc(100vh-250px)] flex justify-center flex-col">
              {children}
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
};

export default Layout;
