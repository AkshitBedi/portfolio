import { ArrowUpRight, GitFork, Star, AlertTriangle } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
}

type FetchResult =
  | { ok: true; repos: GitHubRepo[] }
  | { ok: false; reason: string };

async function fetchPublicRepos(username: string): Promise<FetchResult> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "akshit-bedi-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=8&type=owner`,
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (res.status === 403 || res.status === 429) {
      return {
        ok: false,
        reason: "GitHub API rate limit reached. Showing fallback summary.",
      };
    }

    if (res.status === 404) {
      return {
        ok: false,
        reason: `GitHub user "${username}" not found or has no public repositories yet.`,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        reason: `GitHub API returned status ${res.status}.`,
      };
    }

    const data = (await res.json()) as GitHubRepo[];
    const filtered = data
      .filter((repo) => !repo.fork)
      .slice(0, 6);

    return { ok: true, repos: filtered };
  } catch {
    return {
      ok: false,
      reason: "Unable to reach GitHub REST API at build/request time.",
    };
  }
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubActivitySkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="h-36 rounded-lg border border-border bg-surface/60 p-4"
        >
          <div className="h-4 w-1/2 rounded bg-border/70" />
          <div className="mt-3 h-3 w-5/6 rounded bg-border/50" />
          <div className="mt-2 h-3 w-2/3 rounded bg-border/50" />
        </div>
      ))}
    </div>
  );
}

export async function GitHubActivity() {
  const { githubUsername, links } = portfolioData.profile;
  const result = await fetchPublicRepos(githubUsername);

  if (!result.ok || result.repos.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-background p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono text-xs text-muted">
              <AlertTriangle className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {result.ok
                  ? "No public repositories returned yet."
                  : result.reason}
              </span>
            </div>
            <p className="text-sm text-muted">
              Live repository metadata is fetched via the GitHub REST API with a
              1-hour cache window (`revalidate: 3600`). View repositories
              directly on GitHub.
            </p>
          </div>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-foreground"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>@{githubUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {result.repos.map((repo) => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-border-strong"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                {repo.name}
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-subtle transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
              {repo.description || "Engineering repository — source and documentation."}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-subtle">
            <span className="text-foreground">
              {repo.language || "Code"}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" aria-hidden="true" />
                {repo.stargazers_count}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" aria-hidden="true" />
                {repo.forks_count}
              </span>
              <span>{formatDate(repo.pushed_at)}</span>
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}
