import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AppWrapper } from "@/exports";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "LMS Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="shortcut icon" href="/icon.png" type="image/x-icon" />
      </head>
      <body
        className={`selection:bg-lime-600 selection:text-white ${poppins.className} antialiased bg-slate-100 dark:bg-slate-900`}
        cz-shortcut-listen="true"
      >
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
