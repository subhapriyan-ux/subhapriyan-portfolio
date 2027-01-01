
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SUBHAPRIYAN S | Aspiring Software Engineer",
  description:
    "Personal portfolio of Subhapriyan S, showcasing software development skills, projects and technology interests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
