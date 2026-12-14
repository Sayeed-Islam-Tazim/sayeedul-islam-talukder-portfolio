import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Sayeedul Islam Talukder | Full Stack Software Engineer",
  description:
    "Explore the portfolio of Sayeedul Islam Talukder, a Full Stack Software Engineer specializing in building scalable web applications, responsive user interfaces, and robust backend solutions using modern technologies.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
