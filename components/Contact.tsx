"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  ArrowUp,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { personalInfo } from "@/lib/data";
import toast from "react-hot-toast";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        toast.success("The email has been sent successfully! I will get back to you soon.");
        setFormState({ name: "", email: "", message: "" });
      } else {
        toast.error("The email could not be sent. Please try again later.");
      }
    } catch {
      toast.error("The email could not be sent. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section id="contact" className="section-padding bg-muted/30">
        <div className="container-custom">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              title="Get In"
              accent="Touch"
              description="I’m currently open to new opportunities. Whether you have a question or just want to say hi, feel free to reach out!"
            />

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-full min-w-0"
              >
                <div className="flex h-full flex-col rounded-xl border border-border bg-background p-6">
                  <h3 className="mb-6 text-xl font-semibold">
                    Contact Information
                  </h3>
                  <div className="flex-1 space-y-4">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-muted"
                    >
                      <div className="rounded-lg bg-primary/10 p-2.5">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium [overflow-wrap:anywhere]">
                          {personalInfo.email}
                        </p>
                      </div>
                    </a>

                    {personalInfo.phone && (
                      <a
                        href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-muted"
                      >
                        <div className="rounded-lg bg-primary/10 p-2.5">
                          <Phone className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            Phone
                          </p>
                          <p className="font-medium">{personalInfo.phone}</p>
                        </div>
                      </a>
                    )}

                    <div className="flex items-center gap-4 rounded-lg p-3">
                      <div className="rounded-lg bg-primary/10 p-2.5">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-medium">{personalInfo.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border pt-6">
                    <p className="mb-4 text-sm text-muted-foreground">
                      Connect with me
                    </p>
                    <div className="flex gap-3">
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-muted p-3 transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-muted p-3 transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="GitHub"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="rounded-lg bg-muted p-3 transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="Email"
                      >
                        <Mail className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="h-full min-w-0"
              >
                <form
                  onSubmit={handleSubmit}
                  className="flex h-full flex-col rounded-xl border border-border bg-background p-6"
                >
                  <h3 className="mb-6 text-xl font-semibold">Send a Message</h3>
                  <div className="flex-1 space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full rounded-lg border border-border bg-muted/50 px-4 py-3 text-base transition-colors sm:text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="Your name"
                        autoComplete="name"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full rounded-lg border border-border bg-muted/50 px-4 py-3 text-base transition-colors sm:text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="your@email.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-medium"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        rows={5}
                        className="w-full resize-none rounded-lg border border-border bg-muted/50 px-4 py-3 text-base transition-colors sm:text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                        placeholder="Your message..."
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isLoading ? "Sending..." : "Send Message"}
                      {!isLoading && (
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      )}
                    </button>

                  </div>
                </form>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container-custom">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Jad Elfanity. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Back to top
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
