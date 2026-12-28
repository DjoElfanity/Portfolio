"use client";

import { Fragment, memo } from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";
import toast from "react-hot-toast";
import Image from "next/image";

// Memoized social links to prevent re-renders
const SocialLinks = memo(function SocialLinks() {
  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    toast.success(`Email copied: ${personalInfo.email}`);
  };

  return (
    <div className="mt-8 flex items-center justify-center gap-6 lg:justify-start">
      <a
        href={personalInfo.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground transition-colors hover:text-primary"
        aria-label="GitHub"
      >
        <Github className="h-6 w-6" />
      </a>
      <a
        href={personalInfo.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground transition-colors hover:text-primary"
        aria-label="LinkedIn"
      >
        <Linkedin className="h-6 w-6" />
      </a>
      <button
        onClick={copyEmail}
        className="text-muted-foreground transition-colors hover:text-primary"
        aria-label="Copy email"
      >
        <Mail className="h-6 w-6" />
      </button>
    </div>
  );
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pb-16 pt-28 lg:py-28"
    >
      {/* Background gradient - CSS only */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="container-custom">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
          {/* Profile Photo */}
          <div className="relative flex-shrink-0">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary via-primary/50 to-blue-500/50 opacity-75 blur-sm" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary to-blue-500" />

              {/* Photo container with optimized Image - LCP element */}
              <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-background sm:h-56 sm:w-56 lg:h-72 lg:w-72">
                <Image
                  src="/img/profile.png"
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 224px, 288px"
                  className="object-cover"
                  priority
                  fetchPriority="high"
                />
              </div>
            </div>

            {/* Floating elements - CSS animation */}
            <div
              className="absolute -right-4 top-4 h-8 w-8 rounded-full bg-primary/30 blur-sm animate-bounce"
              style={{ animationDuration: "3s" }}
            />
            <div
              className="absolute -left-2 bottom-8 h-6 w-6 rounded-full bg-blue-500/30 blur-sm animate-bounce"
              style={{ animationDuration: "4s", animationDelay: "0.5s" }}
            />
          </div>

          {/* Content - visible immediately for LCP */}
          <div className="text-center lg:text-left">
            <p className="mb-4 font-mono text-sm text-primary">
              Hi, my name is
            </p>

            {/* H1 is the LCP text element - must be visible immediately */}
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="text-gradient">{personalInfo.name}</span>
            </h1>

            <h2 className="text-xl font-semibold sm:text-2xl md:text-3xl">
              {/* Keep "Full-Stack" on a single line */}
              {personalInfo.title.split(" ").map((word, index) => (
                <Fragment key={word}>
                  {index > 0 && " "}
                  <span className="whitespace-nowrap">{word}</span>
                </Fragment>
              ))}
            </h2>
            <p className="mb-6 mt-2 text-lg font-medium text-muted-foreground sm:text-xl">
              {personalInfo.roles.join(" & ")}
            </p>

            <p className="mb-8 max-w-xl text-base text-muted-foreground sm:text-lg">
              {personalInfo.summary}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Get in Touch
                <Mail className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-all hover:border-primary hover:text-primary"
              >
                View Experience
              </a>
            </div>

            <SocialLinks />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:[@media(min-height:760px)]:block">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground animate-bounce"
            style={{ animationDuration: "2s" }}
          >
            <span className="text-xs">Scroll down</span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
