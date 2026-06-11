"use client";
import { Moon, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="border border-white text-white"
      style={{ borderRadius: 50, padding: 10 }}
    >
      {theme === "dark" ? <SunMedium size={25} /> : <Moon size={25} />}
    </button>
  );
};

export default ThemeSwitcher;
