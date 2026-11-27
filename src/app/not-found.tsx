import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-wider text-accent">
        404 / Not Found
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The requested route or case study slug does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Return home</span>
      </Link>
    </div>
  );
}
