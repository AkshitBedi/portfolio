import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { writingArticles } from "@/data/writing";

export const metadata: Metadata = {
  title: "Technical Writing",
  description:
    "Engineering notes and architectural write-ups by Akshit Bedi on deterministic AI orchestration, fault-tolerant IoT systems, and privacy-conscious multimodal pipelines.",
};

export default function WritingIndexPage() {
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
            Engineering Notes · {writingArticles.length} Articles
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Technical Writing
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Architectural breakdowns and implementation notes distilled directly
            from production systems—covering deterministic control loops,
            layered IoT pipelines, and in-memory speech/vision telemetry.
          </p>
        </header>
      </div>

      <div className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="space-y-6">
          {writingArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-lg border border-border bg-background p-6 transition-colors hover:border-border-strong"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-subtle">
                <div className="flex items-center gap-3">
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {article.readingTime}
                  </span>
                </div>
                <Link
                  href={`/projects/${article.relatedProjectSlug}`}
                  className="text-accent transition-colors hover:text-foreground"
                >
                  Case Study: {article.relatedProjectTitle}
                </Link>
              </div>

              <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                <Link
                  href={`/writing/${article.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {article.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/writing/${article.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
                >
                  <span>Read article</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
