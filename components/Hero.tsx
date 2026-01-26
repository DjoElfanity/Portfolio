"use client";

import { memo, useEffect, useState } from "react";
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background gradient - CSS only */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="container-custom">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Profile Photo */}
          <div
            className={`relative flex-shrink-0 transition-all duration-500 ${
              mounted ? "opacity-100 scale-100" : "opacity-100 scale-100"
            }`}
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-primary via-primary/50 to-blue-500/50 opacity-75 blur-sm" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary to-blue-500" />

              {/* Photo container with optimized Image - LCP element */}
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-background sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <Image
                  src="/img/profile.png"
                  alt={personalInfo.name}
                  fill
                  sizes="(max-width: 640px) 192px, (max-width: 1024px) 256px, 288px"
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

            <h2 className="mb-6 text-xl font-semibold text-muted-foreground sm:text-2xl md:text-3xl">
              {personalInfo.title}
            </h2>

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
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-all hover:border-primary hover:text-primary"
              >
                View Projects
              </a>
            </div>

            <SocialLinks />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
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
