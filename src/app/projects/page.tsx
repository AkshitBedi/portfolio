import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering case studies and full-stack AI/IoT projects by Akshit Bedi.",
};

export default function ProjectsArchivePage() {
  const { projects } = portfolioData;

  return (
    <div className="mx-auto max-w-5xl border-border sm:border-x">
      <div className="border-b border-border px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to home</span>
        </Link>

        <header className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Archive · {projects.length} Engineering Projects
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Projects & Technical Case Studies
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Production backend systems, multimodal AI orchestration, and
            fault-tolerant IoT telemetry—each documented with architecture
            diagrams, database schemas, API contracts, and engineering trade-offs.
          </p>
        </header>
      </div>

      <div className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
