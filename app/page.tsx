import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

// Dynamic imports for below-fold components (bundle-dynamic-imports)
// These components are not visible on initial load, so we defer their JS
const About = dynamic(() => import("@/components/About"), {
  loading: () => <SectionSkeleton />,
});

const Experience = dynamic(() => import("@/components/Experience"), {
  loading: () => <SectionSkeleton />,
});

const Skills = dynamic(() => import("@/components/Skills"), {
  loading: () => <SectionSkeleton />,
});

const Projects = dynamic(() => import("@/components/Projects"), {
  loading: () => <SectionSkeleton />,
});

const Contact = dynamic(() => import("@/components/Contact"), {
  loading: () => <SectionSkeleton />,
});

// Lightweight skeleton for loading states
function SectionSkeleton() {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <div className="mx-auto max-w-2xl animate-pulse">
          <div className="mb-4 h-10 w-48 rounded bg-muted mx-auto" />
          <div className="mb-12 h-4 w-64 rounded bg-muted mx-auto" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="h-48 rounded-xl bg-muted" />
            <div className="h-48 rounded-xl bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
