"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type TerminalCommand =
  | "help"
  | "about"
  | "projects"
  | "skills"
  | "dsa"
  | "resume"
  | "contact"
  | "clear";

interface OutputEntry {
  id: number;
  command: string;
  lines: string[];
}

const COMMAND_CHIPS: TerminalCommand[] = [
  "help",
  "about",
  "projects",
  "skills",
  "dsa",
  "resume",
  "contact",
  "clear",
];

function evaluateCommand(raw: string): string[] | "CLEAR" {
  const cmd = raw.trim().toLowerCase();
  const { profile, projects, skillGroups, dsa } = portfolioData;

  switch (cmd) {
    case "help":
      return [
        "Available commands:",
        "  about     — Identity, education & focus areas",
        "  projects  — Flagship engineering & AI/ML systems",
        "  skills    — Demonstrated stack & active learning",
        "  dsa       — LeetCode stats, topics & write-ups",
        "  resume    — View / download resume PDF path",
        "  contact   — Email, GitHub, LinkedIn & location",
        "  clear     — Clear terminal history",
      ];
    case "about":
      return [
        `${profile.name} (${profile.rolePrimary} | ${profile.roleSecondary})`,
        `${profile.degree}`,
        `${profile.institution} · Class of ${profile.graduationYear}`,
        profile.intro,
      ];
    case "projects":
      return projects.map(
        (p, idx) =>
          `0${idx + 1}. ${p.title} [${p.category}] — ${p.tagline} -> /projects/${p.slug}`
      );
    case "skills":
      return skillGroups.map(
        (g) => `${g.category}: ${g.skills.map((s) => s.name).join(" · ")}`
      );
    case "dsa":
      return [
        `${dsa.platform} (@${dsa.handle}): ${dsa.problemsSolved} solved${dsa.contestRating ? ` | Contest Rating: ${dsa.contestRating}` : ""}`,
        `Core Topics: ${dsa.strongestTopics.join(", ")}`,
        `Profile: ${dsa.profileUrl}`,
      ];
    case "resume":
      return [
        `Resume page: /resume`,
        `Direct PDF:  ${profile.resumePath}`,
      ];
    case "contact":
      return [
        `Email:    ${profile.email}`,
        `GitHub:   ${profile.links.github}`,
        `LinkedIn: ${profile.links.linkedin}`,
        `Location: ${profile.location}`,
      ];
    case "clear":
      return "CLEAR";
    default:
      return [
        `Command not found: "${cmd}". Type "help" or tap a command chip below.`,
      ];
  }
}

export function DeveloperTerminal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<OutputEntry[]>([
    {
      id: 1,
      command: "help",
      lines: evaluateCommand("help") as string[],
    },
  ]);

  const openModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const runCommand = useCallback((rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;
    const result = evaluateCommand(trimmed);
    if (result === "CLEAR") {
      setHistory([]);
    } else {
      setHistory((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), command: trimmed, lines: result },
      ]);
    }
    setInput("");
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl + K or backtick (`) when not typing in an input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) closeModal();
        else openModal();
        return;
      }

      if (e.key === "`" && !isTypingField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        if (dialogRef.current?.open) closeModal();
        else openModal();
      }
    };

    const onCustomOpen = () => openModal();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-terminal", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-terminal", onCustomOpen);
    };
  }, [closeModal, openModal]);

  // Fallback light-dismiss for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <>
      {/* Subtle floating trigger */}
      <button
        type="button"
        onClick={openModal}
        aria-label="Open developer terminal"
        className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full border border-border bg-background/95 px-3.5 py-2 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur transition-colors hover:border-foreground hover:text-accent"
      >
        <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span className="hidden sm:inline">terminal</span>
      </button>

      {/* Native <dialog> modal: browser handles inert page, focus trap, Esc & focus return */}
      <dialog
        ref={dialogRef}
        aria-labelledby="terminal-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[calc(100vw-2rem)] max-w-2xl rounded-lg border border-border bg-background p-0 text-foreground shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
            <h1
              id="terminal-dialog-title"
              className="font-mono text-xs font-semibold text-foreground"
            >
              akshit@portfolio:~ — interactive shell
            </h1>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close terminal"
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-border bg-background text-muted transition-colors hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Tappable command chips for mobile & fast navigation */}
        <div className="flex flex-wrap gap-1.5 border-b border-border bg-surface/50 px-4 py-2.5">
          {COMMAND_CHIPS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output log */}
        <div className="max-h-72 min-h-48 space-y-3 overflow-y-auto px-4 py-3 font-mono text-xs leading-relaxed">
          {history.length === 0 ? (
            <p className="text-subtle">
              Terminal cleared. Type &quot;help&quot; or select a command above.
            </p>
          ) : (
            history.map((entry) => (
              <div key={entry.id} className="space-y-1">
                <p className="font-semibold text-foreground">
                  <span className="text-accent">$</span> {entry.command}
                </p>
                <div className="space-y-0.5 pl-3 text-muted">
                  {entry.lines.map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap break-words">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
          <div ref={logEndRef} />
        </div>

        {/* Prompt input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t border-border bg-surface/60 px-4 py-2.5 font-mono text-xs"
        >
          <span className="font-semibold text-accent" aria-hidden="true">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. about, projects, dsa)..."
            aria-label="Terminal command input"
            autoFocus
            className="w-full bg-transparent text-foreground placeholder:text-subtle focus:outline-none"
          />
          <button
            type="submit"
            className="rounded border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-foreground"
          >
            Run
          </button>
        </form>
      </dialog>
    </>
  );
}
