"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Terminal, X } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface SiteHeaderProps {
  onOpenTerminal?: () => void;
}

const navItems = [
  { label: "Work", href: "/#work", matchPath: "/projects" },
  { label: "Writing", href: "/writing", matchPath: "/writing" },
  { label: "About", href: "/#about", matchPath: null },
  { label: "Resume", href: "/resume", matchPath: "/resume" },
  { label: "Contact", href: "/#contact", matchPath: null },
];

export function SiteHeader({ onOpenTerminal }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleTerminalClick = () => {
    setMobileOpen(false);
    if (onOpenTerminal) {
      onOpenTerminal();
    } else {
      window.dispatchEvent(new CustomEvent("portfolio:open-terminal"));
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-mono text-base font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          aria-label={`${portfolioData.profile.name} home`}
        >
          {portfolioData.profile.wordmark}
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.matchPath !== null && pathname.startsWith(item.matchPath);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={handleTerminalClick}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground"
            title="Open developer terminal (Cmd+K or `)"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CLI</span>
            <kbd className="rounded border border-border bg-background px-1 py-0.5 text-[10px] text-subtle">
              `
            </kbd>
          </button>

          <a
            href={portfolioData.profile.resumePath}
            download="Akshit-Bedi-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-colors hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={portfolioData.profile.resumePath}
            download="Akshit-Bedi-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-colors hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-border bg-background px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={handleTerminalClick}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-3 py-2 font-mono text-xs text-foreground"
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Developer Terminal</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
