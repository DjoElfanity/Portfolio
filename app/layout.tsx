import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import ToasterProvider from "@/components/ToasterProvider";
import MotionProvider from "@/components/MotionProvider";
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
  metadataBase: new URL("https://djo-portfolio.vercel.app"),
  title: "Jad Elfanity | Full-Stack Software Engineer, Product Owner & Scrum Master",
  description:
    "Full-Stack Software Engineer, Product Owner and Scrum Master based in Casablanca. PLM projects at Lectra and web applications with React, Next.js and Node.js.",
  keywords: [
    "Full-Stack Software Engineer",
    "Product Owner",
    "Scrum Master",
    "PLM",
    "Lectra Kubix Link",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Casablanca",
    "Morocco",
  ],
  authors: [{ name: "Jad Elfanity" }],
  openGraph: {
    title: "Jad Elfanity | Full-Stack Software Engineer, Product Owner & Scrum Master",
    description:
      "Full-Stack Software Engineer, Product Owner and Scrum Master based in Casablanca. PLM projects at Lectra and web applications with React, Next.js and Node.js.",
    type: "website",
    locale: "en_US",
    url: "/",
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
        <MotionProvider>{children}</MotionProvider>
        <ToasterProvider />
      </body>
    </html>
  );
}
