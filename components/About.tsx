"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Briefcase, GraduationCap, Languages } from "lucide-react";
import { personalInfo, education, languages } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Get to know more about my background, education, and what drives me.
          </p>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column - Bio */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="space-y-6"
            >
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <Briefcase className="h-5 w-5 text-primary" />
                  Who I Am
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  I&apos;m a passionate Full-Stack Software Engineer based in{" "}
                  <span className="text-foreground">{personalInfo.location}</span>.
                  With over 2 years of experience, I specialize in building
                  modern web applications using ReactJs, NextJs, Node.js, and the latest
                  technologies.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Beyond coding, I bring strong leadership skills as a{" "}
                  <span className="text-foreground">Scrum Master</span> and{" "}
                  <span className="text-foreground">Product Owner</span>,
                  helping teams deliver high-quality products efficiently.
                </p>
              </div>

              {/* Languages */}
              <div className="rounded-xl border border-border bg-background p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <Languages className="h-5 w-5 text-primary" />
                  Languages
                </h3>
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-3">
                      <span className="w-20 text-sm text-muted-foreground">
                        {lang.name}
                      </span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`h-2 w-6 rounded-full ${
                              i < lang.level ? "bg-primary" : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Education */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="rounded-xl border border-border bg-background p-6"
            >
              <h3 className="mb-6 flex items-center gap-2 text-xl font-semibold">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    className="relative border-l-2 border-primary/30 pl-6"
                  >
                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
                    <p className="font-mono text-xs text-primary">{edu.period}</p>
                    <h4 className="mt-1 font-semibold">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
