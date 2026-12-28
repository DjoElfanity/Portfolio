"use client";

import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experiences, internships } from "@/lib/data";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <motion.div {...reveal}>
          <SectionHeading
            title="Work"
            accent="Experience"
            description="From PLM projects at Lectra to freelance web development."
          />
        </motion.div>

        <div className="mx-auto max-w-4xl">
          <ol className="relative space-y-8 md:space-y-10">
            {/* Timeline line */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-2 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent"
            />

            {experiences.map((exp) => (
              <motion.li
                key={`${exp.company}-${exp.period}`}
                {...reveal}
                className="relative pl-8 md:pl-12"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-primary bg-background"
                />

                <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="font-mono text-primary">{exp.period}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {exp.location}
                  </span>
                </div>

                <article className="group rounded-xl border border-border bg-background p-5 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 sm:p-6">
                  <h3 className="mb-1 text-lg font-bold transition-colors group-hover:text-primary sm:text-xl">
                    {exp.title}
                  </h3>
                  <p className="flex items-center gap-2 font-medium text-primary">
                    <Building2 className="h-4 w-4 shrink-0" />
                    {exp.company}
                  </p>
                  {exp.note && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {exp.note}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {exp.missions && (
                    <dl className="mt-6 divide-y divide-border border-y border-border">
                      {exp.missions.map((mission) => (
                        <div
                          key={mission.name}
                          className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                        >
                          <dt className="font-semibold">{mission.name}</dt>
                          <dd className="text-sm leading-relaxed">
                            <span className="block font-medium text-primary">
                              {mission.role}
                            </span>
                            <span className="text-muted-foreground">
                              {mission.description}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>

          <motion.div {...reveal} className="mt-14">
            <h3 className="mb-6 text-xl font-semibold">Internships</h3>
            <ul className="grid gap-6 md:grid-cols-2">
              {internships.map((stage) => (
                <li
                  key={stage.company}
                  className="rounded-xl border border-border bg-background p-5 sm:p-6"
                >
                  <p className="font-mono text-xs text-primary">
                    {stage.period}
                  </p>
                  <h4 className="mt-2 font-semibold">{stage.title}</h4>
                  <p className="text-sm font-medium text-primary">
                    {stage.company}, {stage.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
