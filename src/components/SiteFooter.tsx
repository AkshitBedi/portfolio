import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function SiteFooter() {
  const { profile } = portfolioData;

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="font-mono text-sm font-semibold text-foreground">
            {profile.wordmark} <span className="font-sans font-normal text-muted">— {profile.name}</span>
          </p>
          <p className="font-mono text-xs text-subtle">
            {profile.institutionShort} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted">
          <Link href="/projects" className="transition-colors hover:text-foreground">
            All Projects
          </Link>
          <Link href="/writing" className="transition-colors hover:text-foreground">
            Writing
          </Link>
          <Link href="/resume" className="transition-colors hover:text-foreground">
            Resume
          </Link>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <span className="font-mono text-[11px] text-subtle">
            Press <kbd className="rounded border border-border bg-background px-1 py-0.5">`</kbd> for CLI
          </span>
        </div>
      </div>
    </footer>
  );
}
