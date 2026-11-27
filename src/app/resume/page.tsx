import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume, engineering experience, and verified SDE & AI/ML stack for Akshit Bedi (B.E. ENC, Thapar Institute of Engineering & Technology).",
};

const resumeSkillSummary = [
  {
    label: "Languages",
    items: "Java, Python, C++, C, TypeScript, JavaScript, SQL, HTML/CSS",
  },
  {
    label: "Frameworks & Libraries",
    items:
      "FastAPI, Flask, React, Cytoscape.js, NetworkX, SQLAlchemy 2, Alembic, REST APIs, Pydantic, OpenCV, MediaPipe",
  },
  {
    label: "Tools, Cloud & AI",
    items:
      "PostgreSQL 16, SQLite, JWT, Argon2id, Docker, Docker Compose, Vercel, Microsoft Azure, Nginx, systemd, pytest, ruff, Linux CLI, Postman, AWS (basics), Google Gemini API, faster-whisper",
  },
];

export default function ResumePage() {
  const { profile, projects, timeline, achievements } = portfolioData;
  const educationEntries = timeline.filter((t) => t.track === "education");
  const leadershipEntries = timeline.filter((t) => t.track === "leadership");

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

        <header className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Curriculum Vitae
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {profile.name} — Resume
            </h1>
            <p className="mt-2 font-mono text-xs text-muted">
              {profile.rolePrimary} (Primary) · {profile.roleSecondary}{" "}
              (Secondary) · {profile.institutionShort}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.resumePath}
              download="Akshit-Bedi-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2.5 text-xs font-medium text-background transition-colors hover:bg-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>
      </div>

      {/* Quick Scannable Summary + Links */}
      <section className="grid gap-8 border-b border-border px-5 py-10 sm:px-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Education & Technical Training
            </h2>
            <div className="mt-3 space-y-4">
              {educationEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground">
                      {entry.title}
                    </h3>
                    <span className="font-mono text-xs text-accent">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {entry.organization} · {entry.location}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                  {entry.highlights.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {entry.highlights.map((h) => (
                        <li key={h} className="text-xs text-muted">
                          — {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Projects Summary
            </h2>
            <div className="mt-3 space-y-3">
              {projects.map((project) => (
                <div
                  key={project.slug}
                  className="rounded-lg border border-border bg-background p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                    <span className="font-mono text-xs text-accent">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {project.tagline}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Campus Leadership & Extracurriculars
            </h2>
            <ul className="mt-3 divide-y divide-border rounded-lg border border-border bg-background">
              {leadershipEntries.map((entry) => (
                <li key={entry.id} className="p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-foreground">
                      {entry.title} — {entry.organization}
                    </p>
                    <span className="font-mono text-[11px] text-subtle">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-border bg-background p-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Direct Links
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 font-mono text-foreground transition-colors hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-foreground transition-colors hover:text-accent"
                >
                  <GitHubIcon
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>github.com/{profile.githubUsername}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-foreground transition-colors hover:text-accent"
                >
                  <LinkedInIcon
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>linkedin.com/in/akshit-bedi-1007b023a</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-background p-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Technical Skills
            </h2>
            <div className="mt-3 space-y-3">
              {resumeSkillSummary.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    {group.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
              Key Achievements
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              {achievements.map((item) => (
                <li key={item.id}>
                  — <span className="font-medium text-foreground">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Embedded PDF Viewer with clean fallback */}
      <section className="px-5 py-10 sm:px-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            Document Preview
          </h2>
          <span className="font-mono text-[11px] text-subtle">
            {profile.resumePath}
          </span>
        </div>

        <div className="overflow-hidden rounded-lg border border-border bg-background">
          <iframe
            src={`${profile.resumePath}#view=FitH`}
            title={`${profile.name} Resume PDF`}
            className="h-[720px] w-full bg-white"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-background px-4 py-3 text-xs text-muted">
            <span>
              If the embedded PDF preview does not render in your browser, use
              the direct download link.
            </span>
            <a
              href={profile.resumePath}
              download="Akshit-Bedi-Resume.pdf"
              className="font-mono font-medium text-accent underline underline-offset-4"
            >
              Download PDF
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
