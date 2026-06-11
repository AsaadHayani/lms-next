"use client";
import { COOKIES } from "@/exports";
import Lottie from "lottie-react";
import Link from "next/link";
import { useState, useEffect } from "react";

const Hero = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    setIsLoggedIn(!!COOKIES.get("Bearer"));
  }, []);

  return (
    <section className="min-h-[calc(100vh-123px)] container mx-auto lg:px-8 grid place-content-center">
      <div className="md:grid md:grid-cols-2 md:items-center md:gap-4">
        <div className="text-center space-y-4 md:text-left">
          <h1 className="text-4xl md:text-5xl">
            Education Website - Using MERN Stack By{" "}
            <span className="text-gradient animate-pulse">Asaad Hayani</span>
          </h1>
          <p>
            Using Next.js, Typescript, React Query, Tailwind CSS, Express.js,
            MongoDB.
            <br />
            You can create, update, delete, and view courses, lessons, students,
            and resumes for students.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            {isLoggedIn ? (
              <>
                <Link
                  className="my-btn bg-gradient text-white"
                  href="/dashboard"
                >
                  Dashboard
                </Link>
                <button
                  className="my-border"
                  onClick={() => {
                    COOKIES.remove("Bearer");
                    window.location.href = "/";
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="my-btn bg-gradient text-white" href="/login">
                  Login
                </Link>
                <Link className="my-btn my-border" href="/register">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="hidden md:block">
          <Lottie
            animationData={require("../../public/hero.json")}
            loop
            autoplay
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
