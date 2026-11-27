import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { getArticleBySlug, writingArticles } from "@/data/writing";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return writingArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function WritingArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const currentIndex = writingArticles.findIndex(
    (item) => item.slug === article.slug
  );
  const nextArticle =
    writingArticles[(currentIndex + 1) % writingArticles.length];

  return (
    <article className="mx-auto max-w-5xl border-border sm:border-x">
      <div className="border-b border-border px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All articles</span>
          </Link>

          <div className="flex items-center gap-3 font-mono text-xs text-subtle">
            <span>{article.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {article.readingTime}
            </span>
          </div>
        </div>

        <header className="mt-6">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl sm:leading-[1.15]">
            {article.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            {article.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href={`/projects/${article.relatedProjectSlug}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground hover:text-accent"
            >
              <span>Project Case Study: {article.relatedProjectTitle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </header>
      </div>

      {/* Article Body */}
      <div className="px-5 py-10 sm:px-8 sm:py-14">
        <div className="space-y-8 rounded-lg border border-border bg-background p-6 sm:p-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-muted sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}

              {section.codeBlock && (
                <div className="mt-4 overflow-hidden rounded-md border border-border bg-surface">
                  <div className="border-b border-border px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                    {section.codeBlock.label}
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-foreground">
                    {section.codeBlock.content}
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Footer Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <Link
            href="/writing"
            className="font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            ← Back to Writing
          </Link>
          <Link
            href={`/writing/${nextArticle.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>Next: {nextArticle.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
