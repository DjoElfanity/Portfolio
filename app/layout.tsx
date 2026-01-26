import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import ToasterProvider from "@/components/ToasterProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jad Elfanity | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer with 2+ years of experience in React, Node.js, and modern web development. Based in Casablanca, Morocco.",
  keywords: [
    "Full-Stack Developer",
    "Software Engineer",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Morocco",
  ],
  authors: [{ name: "Jad Elfanity" }],
  openGraph: {
    title: "Jad Elfanity | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer with 2+ years of experience in React, Node.js, and modern web development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
