import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileCode2 } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <article className="group flex flex-col justify-between rounded-lg border border-border bg-background p-6 transition-colors hover:border-border-strong">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
            {project.category}
          </span>
          <span className="font-mono text-xs text-subtle">
            {project.year} · {project.status}
          </span>
        </div>

        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-muted">{project.tagline}</p>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-l-2 border-border pl-3">
          {project.highlights.slice(0, 3).map((item) => (
            <li key={item} className="text-xs leading-relaxed text-muted">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Strict Verification Rule: Conditionally omit Live Demo when liveUrl is null or empty */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
        {hasLiveDemo && project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-background"
        >
          <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        <Link
          href={`/projects/${project.slug}`}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-accent"
        >
          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Case Study</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
