"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Heart, Languages, UserRound } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { achievements, education, interests, languages } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 0.5 },
  });

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div ref={ref} className="container-custom">
        <motion.div {...reveal(0)}>
          <SectionHeading
            title="About"
            accent="Me"
            description="An engineer who builds software, owns the product and leads agile teams."
          />
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div {...reveal(0.1)} className="flex flex-col gap-6">
            <div className="flex-1 rounded-xl border border-border bg-background p-6">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                <UserRound className="h-5 w-5 text-primary" />
                Who I Am
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Software engineer on assignment at{" "}
                <span className="text-foreground">Lectra</span> since February
                2024, first on a permanent contract with Akkodis, then as a
                freelancer via IN-CTECH for Akkodis since November 2026.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                I combine development,{" "}
                <span className="text-foreground">Product Ownership</span> and
                the <span className="text-foreground">Scrum Master</span> role
                on PLM projects (Lectra Kubix Link). Alongside this, I build
                full-stack web applications with React, Node.js, Next.js and
                TypeScript.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-6">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                <Languages className="h-5 w-5 text-primary" />
                Languages
              </h3>
              <dl className="grid gap-4 text-sm sm:grid-cols-3">
                {languages.map((lang) => (
                  <div key={lang.name}>
                    <dt className="font-medium">{lang.name}</dt>
                    <dd className="text-muted-foreground">{lang.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          <motion.div {...reveal(0.2)} className="flex flex-col gap-6">
            <div className="flex-1 rounded-xl border border-border bg-background p-6">
              <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h3>
              <ol className="space-y-8">
                {education.map((edu) => (
                  <li
                    key={edu.degree}
                    className="relative border-l-2 border-primary/30 pl-6"
                  >
                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
                    <p className="font-mono text-xs text-primary">{edu.period}</p>
                    <h4 className="mt-1 font-semibold">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-border bg-background p-6">
              <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                <Heart className="h-5 w-5 text-primary" />
                Interests
              </h3>
              <ul className="flex min-h-10 flex-wrap items-center gap-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md bg-muted px-3 py-1.5 text-sm text-foreground/80"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div {...reveal(0.3)} className="mt-12">
          <h3 className="mb-6 text-center text-xl font-semibold">
            Key Achievements
          </h3>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map(({ title, description, icon: Icon }) => (
              <li
                key={title}
                className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary/50"
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-2.5">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h4 className="mb-2 font-semibold">{title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
