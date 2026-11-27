import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { getProjectBySlug, portfolioData } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasLiveDemo = Boolean(
    project.liveUrl && project.liveUrl.trim().length > 0
  );
  const currentIndex = portfolioData.projects.findIndex(
    (p) => p.slug === project.slug
  );
  const nextProject =
    portfolioData.projects[
      (currentIndex + 1) % portfolioData.projects.length
    ];

  return (
    <article className="mx-auto max-w-5xl border-border sm:border-x">
      <div className="border-b border-border px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All projects</span>
          </Link>
          <span className="font-mono text-xs text-subtle">
            {project.category} · {project.year} · {project.status}
          </span>
        </div>

        {/* Header & Overview */}
        <header className="mt-6">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-base font-medium text-muted sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Conditional Live Demo + GitHub */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {hasLiveDemo && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-accent"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Source on GitHub</span>
            </a>
          </div>
        </header>
      </div>

      {/* Overview & Problem Statement */}
      <section className="grid gap-6 border-b border-border px-5 py-10 sm:px-8 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-background p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            01 / Overview
          </p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">
            System Purpose
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-background p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            02 / Problem Statement
          </p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">
            Engineering Bottleneck
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.problemStatement}
          </p>
        </div>
      </section>

      {/* System Architecture Diagram */}
      <section className="border-b border-border px-5 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          03 / Architecture
        </p>
        <h2 className="mt-1 mb-5 text-xl font-semibold text-foreground">
          System Architecture Diagram
        </h2>
        <ArchitectureDiagram
          title={project.title}
          summary={project.architecture.summary}
          nodes={project.architecture.nodes}
          edges={project.architecture.edges}
        />
      </section>

      {/* Stack Breakdown */}
      <section className="border-b border-border px-5 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          04 / Stack Breakdown
        </p>
        <h2 className="mt-1 mb-5 text-xl font-semibold text-foreground">
          Layer-by-Layer Implementation
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-background p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Frontend
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-muted">
              {project.stackBreakdown.frontend.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-background p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Backend
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-muted">
              {project.stackBreakdown.backend.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-background p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Database
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-muted">
              {project.stackBreakdown.database.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-background p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              ML Pipeline
            </h3>
            {project.stackBreakdown.mlPipeline &&
            project.stackBreakdown.mlPipeline.length > 0 ? (
              <ul className="mt-2.5 space-y-1.5 text-xs text-muted">
                {project.stackBreakdown.mlPipeline.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2.5 text-xs text-subtle">
                Deterministic systems architecture (no ML inference layer).
              </p>
            )}
          </div>
        </div>
      </section>

      {/* API Design & Database Schema */}
      <section className="border-b border-border px-5 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          05 / Contracts & Storage
        </p>
        <h2 className="mt-1 mb-6 text-xl font-semibold text-foreground">
          API Design & Database Schema
        </h2>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* API Endpoints */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              API / Transport Endpoints
            </h3>
            {project.apiDesign.map((ep) => (
              <div
                key={`${ep.method}-${ep.path}`}
                className="rounded-lg border border-border bg-background p-4"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded bg-foreground px-1.5 py-0.5 text-[10px] font-semibold text-background">
                    {ep.method}
                  </span>
                  <code className="font-semibold text-foreground">
                    {ep.path}
                  </code>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {ep.summary}
                </p>
                {ep.payload && (
                  <pre className="mt-2.5 overflow-x-auto rounded border border-border bg-surface p-2.5 font-mono text-[11px] text-foreground">
                    {ep.payload}
                  </pre>
                )}
              </div>
            ))}
          </div>

          {/* Database Schema */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Schema Definitions
            </h3>
            {project.databaseSchema.map((table) => (
              <div
                key={table.name}
                className="overflow-hidden rounded-lg border border-border bg-background"
              >
                <div className="border-b border-border bg-surface px-4 py-2 font-mono text-xs font-semibold text-foreground">
                  table: <span className="text-accent">{table.name}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="border-b border-border bg-surface/40 text-[11px] text-subtle">
                      <tr>
                        <th className="px-4 py-2 font-medium">Column</th>
                        <th className="px-4 py-2 font-medium">Type</th>
                        <th className="px-4 py-2 font-medium">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {table.columns.map((col) => (
                        <tr key={col.name}>
                          <td className="px-4 py-2 font-medium text-foreground">
                            {col.name}
                          </td>
                          <td className="px-4 py-2 text-accent">{col.type}</td>
                          <td className="px-4 py-2 text-muted">
                            {col.notes || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Decisions, Challenges & Trade-Offs */}
      <section className="border-b border-border px-5 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          06 / Engineering Decisions
        </p>
        <h2 className="mt-1 mb-5 text-xl font-semibold text-foreground">
          Key Challenges & Architectural Trade-Offs
        </h2>

        <div className="space-y-4">
          {project.engineeringDecisions.map((item) => (
            <div
              key={item.decision}
              className="rounded-lg border border-border bg-background p-5"
            >
              <h3 className="text-sm font-semibold text-foreground">
                {item.decision}
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Rationale
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.rationale}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Trade-Off Accepted
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.tradeoff}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Backend Architecture & Engineering Deep Dive (when defined) */}
      {project.backendDeepDive && project.backendDeepDive.length > 0 && (
        <section className="border-b border-border px-5 py-10 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            07 / Systems Q&A
          </p>
          <h2 className="mt-1 mb-2 text-xl font-semibold text-foreground">
            Backend Architecture & Engineering Deep Dive
          </h2>
          <p className="mb-6 max-w-2xl text-xs leading-relaxed text-muted">
            Direct architectural answers covering determinism, concurrency,
            fault tolerance, authentication, SQLite WAL persistence, and
            verifiable performance characteristics.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            {project.backendDeepDive.map((item, idx) => (
              <div
                key={item.question}
                className="rounded-lg border border-border bg-background p-5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-subtle">
                    Q0{idx + 1}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  {item.question}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testing Strategy & Measurable Metrics */}
      <section className="px-5 py-10 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          {project.backendDeepDive?.length ? "08" : "07"} / Verification &
          Benchmarks
        </p>
        <h2 className="mt-1 mb-6 text-xl font-semibold text-foreground">
          Testing Strategy & Performance Metrics
        </h2>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-lg border border-border bg-background p-5 lg:col-span-6">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Testing & Verification
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-muted">
              {project.testingStrategy.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-border bg-background p-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-foreground">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-muted">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Nav to Next Case Study */}
      <div className="flex items-center justify-between border-t border-border px-5 py-8 sm:px-8">
        <Link
          href="/projects"
          className="font-mono text-xs text-muted transition-colors hover:text-foreground"
        >
          ← Back to Archive
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
        >
          <span>Next: {nextProject.title}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
