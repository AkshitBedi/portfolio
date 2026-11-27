import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Clock,
  Code2,
  ExternalLink,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { writingArticles } from "@/data/writing";
import { Reveal } from "@/components/MotionProvider";
import { ProjectCard } from "@/components/ProjectCard";
import {
  GitHubActivity,
  GitHubActivitySkeleton,
} from "@/components/GitHubActivity";
import {
  LeetCodeHeatmap,
  LeetCodeHeatmapSkeleton,
} from "@/components/LeetCodeHeatmap";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  const {
    profile,
    projects,
    skillGroups,
    dsa,
    timeline,
    achievements,
    changelog,
  } = portfolioData;

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const demonstratedSkills = skillGroups.filter(
    (g) => g.category !== "Currently Learning"
  );
  const learningSkills = skillGroups.find(
    (g) => g.category === "Currently Learning"
  );

  const educationEntries = timeline.filter((t) => t.track === "education");
  const leadershipEntries = timeline.filter((t) => t.track === "leadership");

  const technicalAchievements = achievements.filter(
    (a) => a.track === "technical"
  );
  const extracurricularAchievements = achievements.filter(
    (a) => a.track === "extracurricular"
  );

  return (
    <div className="mx-auto max-w-5xl border-border sm:border-x">
      {/* 1. HERO SECTION */}
      <section className="border-b border-border px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-foreground">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </div>

          <h1 className="mt-6 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
            {profile.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </p>

          {/* Metadata strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border border-border bg-background px-3.5 py-2.5 font-mono text-xs text-muted">
            <span>
              <strong className="font-semibold text-foreground">
                PRIMARY FOCUS:
              </strong>{" "}
              {profile.rolePrimary}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              |
            </span>
            <span>
              <strong className="font-semibold text-foreground">
                SECONDARY FOCUS:
              </strong>{" "}
              {profile.roleSecondary}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              |
            </span>
            <span className="text-accent">{profile.institutionShort}</span>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              <span>Explore my work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.resumePath}
              download="Akshit-Bedi-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              <span>Download resume</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* 2. ABOUT ME */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-b border-border px-5 py-14 sm:px-8 sm:py-16"
      >
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                01 / About Me
              </p>
              <h2
                id="about-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground"
              >
                Engineering Approach
              </h2>
              <p className="mt-2 font-mono text-xs text-subtle">
                {profile.institutionShort}
              </p>
            </div>

            <div className="space-y-4 rounded-lg border border-border bg-background p-6 lg:col-span-8">
              {profile.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-foreground sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
              <p className="border-t border-border pt-4 text-sm font-semibold text-foreground sm:text-[15px]">
                {profile.aboutClosing}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-mt-20 border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                02 / Featured Work
              </p>
              <h2
                id="work-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Selected Systems & AI Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              <span>View all {projects.length} projects</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. TECHNICAL WRITING */}
      <section
        id="writing"
        aria-labelledby="writing-heading"
        className="scroll-mt-20 border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                03 / Technical Writing
              </p>
              <h2
                id="writing-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Architecture & Engineering Notes
              </h2>
            </div>
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
            >
              <span>View all {writingArticles.length} articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {writingArticles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-lg border border-border bg-background p-5 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-subtle">
                    <span>{article.publishedAt}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingTime}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight text-foreground">
                    <Link
                      href={`/writing/${article.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
                  <span className="font-mono text-[11px] text-subtle">
                    {article.tags.slice(0, 2).join(" · ")}
                  </span>
                  <Link
                    href={`/writing/${article.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 5. TECHNICAL SKILLS (Split & Weighted) */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              04 / Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Demonstrated Capabilities & Active Learning
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {profile.aboutExtended}
            </p>
          </div>

          {/* Demonstrated Skills */}
          <div className="grid gap-6 md:grid-cols-2">
            {demonstratedSkills.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-border bg-background p-6"
              >
                <div className="mb-4 border-b border-border pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Demonstrated
                  </span>
                  <h3 className="mt-0.5 text-base font-semibold text-foreground">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{group.subtitle}</p>
                </div>

                <ul className="space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <p className="text-sm font-medium text-foreground">
                        {skill.name}
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {skill.context}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Currently Learning (Clearly Separated) */}
          {learningSkills && (
            <div className="mt-6 rounded-lg border border-dashed border-border-strong bg-background p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Active Exploration
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    {learningSkills.category}
                  </h3>
                </div>
                <p className="text-xs text-muted">
                  {learningSkills.subtitle}
                </p>
              </div>

              <div
                className={`grid gap-4 ${
                  learningSkills.skills.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-3"
                }`}
              >
                {learningSkills.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded border border-border bg-surface/50 p-3.5"
                  >
                    <p className="font-mono text-xs font-semibold text-foreground">
                      {skill.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Reveal>
      </section>

      {/* 6. DSA & PROBLEM SOLVING */}
      <section
        aria-labelledby="dsa-heading"
        className="border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                05 / Problem Solving
              </p>
              <h2
                id="dsa-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Data Structures & Algorithms
              </h2>
            </div>
            <a
              href={dsa.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground"
            >
              <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>
                {dsa.platform} (@{dsa.handle})
              </span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-lg border border-border bg-background p-5 lg:col-span-5">
              <div className="grid grid-cols-2 gap-4 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Solved
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-foreground">
                    {dsa.problemsSolved}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Primary Languages
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-foreground">
                    {dsa.contestRating || "C++ / Python"}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-muted">{dsa.streakNote}</p>

              <div className="mt-4">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                  Strongest Topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {dsa.strongestTopics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-border bg-surface px-2 py-1 font-mono text-[11px] text-foreground"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-background p-5 lg:col-span-7">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-subtle">
                {dsa.writeups.length > 0
                  ? "Selected Solution Write-Ups"
                  : "Problem-Solving Approach"}
              </p>
              {dsa.writeups.length > 0 ? (
                <ul className="divide-y divide-border">
                  {dsa.writeups.map((item) => (
                    <li key={item.title} className="py-3 first:pt-0 last:pb-0">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                            {item.title}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-muted">
                            {item.topic} · {item.difficulty} · {item.complexity}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted">
                    Focused on clean asymptotic complexity, edge-case rigor,
                    and translating classic algorithmic patterns (arrays,
                    trees, graphs, dynamic programming, sliding window, and two
                    pointers) into production backend systems.
                  </p>
                  <a
                    href={dsa.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                  >
                    <span>View solved submissions on LeetCode</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <Suspense fallback={<LeetCodeHeatmapSkeleton />}>
            <LeetCodeHeatmap />
          </Suspense>
        </Reveal>
      </section>

      {/* 7. EXPERIENCE, EDUCATION & LEADERSHIP (Strictly Separated) */}
      <section
        aria-labelledby="timeline-heading"
        className="border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              06 / Background
            </p>
            <h2
              id="timeline-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Education, Technical Training & Campus Leadership
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Column 1: Education & Technical Training */}
            <div className="rounded-lg border border-border bg-background p-6">
              <h3 className="mb-5 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Education & Technical Training
              </h3>
              <ol className="relative space-y-6 border-l border-border pl-5">
                {educationEntries.map((entry) => (
                  <li key={entry.id} className="relative">
                    <span
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-accent">
                      {entry.period}
                    </p>
                    <h4 className="mt-1 text-base font-semibold text-foreground">
                      {entry.title}
                    </h4>
                    <p className="text-xs font-medium text-muted">
                      {entry.organization} · {entry.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {entry.summary}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {entry.highlights.map((h) => (
                        <li key={h} className="text-xs text-muted">
                          — {h}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>

            {/* Column 2: Campus Leadership & Extracurriculars */}
            <div className="rounded-lg border border-border bg-background p-6">
              <h3 className="mb-5 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Campus Leadership & Extracurriculars
              </h3>
              <ol className="relative space-y-6 border-l border-border pl-5">
                {leadershipEntries.map((entry) => (
                  <li key={entry.id} className="relative">
                    <span
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-border-strong bg-background"
                      aria-hidden="true"
                    />
                    <p className="font-mono text-xs text-subtle">
                      {entry.period}
                    </p>
                    <h4 className="mt-1 text-base font-semibold text-foreground">
                      {entry.title}
                    </h4>
                    <p className="text-xs font-medium text-muted">
                      {entry.organization} · {entry.location}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {entry.summary}
                    </p>
                    <ul className="mt-2 space-y-1">
                      {entry.highlights.map((h) => (
                        <li key={h} className="text-xs text-muted">
                          — {h}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 8. ACHIEVEMENTS */}
      <section
        aria-labelledby="achievements-heading"
        className="border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              07 / Milestones
            </p>
            <h2
              id="achievements-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Achievements
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-border bg-background p-6">
              <h3 className="mb-4 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Technical
              </h3>
              <ul className="space-y-4">
                {technicalAchievements.map((item) => (
                  <li key={item.id} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <span className="shrink-0 font-mono text-xs text-subtle">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-background p-6">
              <h3 className="mb-4 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Extracurricular & Competitions
              </h3>
              <ul className="space-y-4">
                {extracurricularAchievements.map((item) => (
                  <li key={item.id} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <span className="shrink-0 font-mono text-xs text-subtle">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. GITHUB ACTIVITY (REST API + Suspense + Graceful Fallback) */}
      <section
        aria-labelledby="github-heading"
        className="border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                08 / Open Source & Code
              </p>
              <h2
                id="github-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Recent GitHub Repositories
              </h2>
            </div>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted transition-colors hover:text-foreground"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>github.com/{profile.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <Suspense fallback={<GitHubActivitySkeleton />}>
            <GitHubActivity />
          </Suspense>
        </Reveal>
      </section>

      {/* 10. CHANGELOG / DEV JOURNEY */}
      <section
        aria-labelledby="changelog-heading"
        className="border-b border-border px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                09 / Changelog
              </p>
              <h2
                id="changelog-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Engineering Log
              </h2>
            </div>
            <span className="hidden items-center gap-1.5 font-mono text-xs text-subtle sm:inline-flex">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Shipped updates only</span>
            </span>
          </div>

          <ul className="divide-y divide-border rounded-lg border border-border bg-background">
            {changelog.map((entry) => (
              <li
                key={`${entry.date}-${entry.title}`}
                className="grid gap-2 p-5 sm:grid-cols-12 sm:items-start sm:gap-4"
              >
                <div className="flex items-center gap-2.5 sm:col-span-3">
                  <span className="font-mono text-xs font-medium text-foreground">
                    {entry.date}
                  </span>
                  <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    {entry.tag}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <p className="text-sm font-medium text-foreground">
                    {entry.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {entry.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 11. CONTACT */}
      <div className="px-5 sm:px-8">
        <ContactSection />
      </div>
    </div>
  );
}
