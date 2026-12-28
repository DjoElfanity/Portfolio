"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Folder, Github } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo, projects } from "@/lib/data";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding">
      <div ref={ref} className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            title="Featured"
            accent="Projects"
            description="Web applications designed and built for clients and companies."
          />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.client}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
            >
              {/* Gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-4 flex items-center justify-between gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <Folder className="h-6 w-6 text-primary" />
                </div>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative inline-flex items-center gap-2 py-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {project.link.label}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>

              <h3 className="text-xl font-bold transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <p className="mb-3 font-medium text-primary">{project.client}</p>
              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-auto flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium transition-all hover:border-primary hover:text-primary"
          >
            <Github className="h-5 w-5" />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
