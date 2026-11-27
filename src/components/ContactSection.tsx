"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { portfolioData } from "@/data/portfolio";

type SubmitState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactSection() {
  const { profile } = portfolioData;
  const formRef = useRef<HTMLFormElement>(null);
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

  // Sync aria-invalid & aria-describedby post-interaction (+ fallback if :user-invalid is unsupported)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap<
      HTMLElement,
      { interacted: boolean; blurred: boolean }
    >();

    const linkError = (el: HTMLElement, show: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (show) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncField = (el: EventTarget | null) => {
      if (
        !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)
      ) {
        return;
      }

      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      el.setAttribute("aria-invalid", invalid ? "true" : "false");
      linkError(el, invalid);
    };

    const handleFallback = (
      el: HTMLInputElement | HTMLTextAreaElement,
      type: string
    ) => {
      if (supportsUserInvalid) return;
      if (type === "invalid") {
        dirtyState.set(el, { interacted: true, blurred: true });
      } else if (type === "input") {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(el, st);
        if (!st.blurred) return;
      } else if (type === "blur") {
        const st = dirtyState.get(el) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(el, st);
        if (!st.interacted) return;
      }
      const valid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !valid);
      el.classList.toggle("user-valid-fallback", valid);
    };

    form
      .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
      .forEach((el) => el.setAttribute("aria-invalid", "false"));

    const onBlur = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        handleFallback(e.target, "blur");
        syncField(e.target);
      }
    };
    const onInput = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        handleFallback(e.target, "input");
        syncField(e.target);
      }
    };
    const onInvalid = (e: Event) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        handleFallback(e.target, "invalid");
        syncField(e.target);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    setSubmitState({ status: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: data.error || "Unable to send message right now.",
        });
        return;
      }

      form.reset();
      form
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
        .forEach((el) => {
          el.setAttribute("aria-invalid", "false");
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        });

      setSubmitState({
        status: "success",
        message:
          data.message || "Message received. I will get back to you shortly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending message. Please email directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            10 / Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Get in Touch
          </h2>
        </div>
        <p className="flex items-center gap-1.5 font-mono text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>Location: {profile.location}</span>
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Column: Direct Channels & Copy Email */}
        <div className="space-y-6 lg:col-span-5">
          <p className="text-sm leading-relaxed text-muted">
            Open to software engineering internships, backend/AI systems
            collaborations, and technical discussions. Reach out via email or
            send a structured message directly.
          </p>

          <div className="rounded-lg border border-border bg-background p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              Direct Email
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:text-accent"
            >
              <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:text-accent"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Accessible Contact Form */}
        <div className="lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-4 rounded-lg border border-border bg-background p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-foreground"
                >
                  Name
                </label>
                <span
                  id="name-hint"
                  className="mt-0.5 block font-mono text-[11px] text-subtle"
                >
                  Minimum 2 characters
                </span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Jane Doe"
                  aria-describedby="name-hint"
                  data-error="name-error"
                  className="form-control mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle"
                />
                <div id="name-error" className="error-msg">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                  <span>Please enter your name (at least 2 characters).</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-foreground"
                >
                  Email Address
                </label>
                <span
                  id="email-hint"
                  className="mt-0.5 block font-mono text-[11px] text-subtle"
                >
                  Format: you@domain.com
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-describedby="email-hint"
                  data-error="email-error"
                  className="form-control mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle"
                />
                <div id="email-error" className="error-msg">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                  <span>Enter an email address in the format you@domain.com.</span>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-foreground"
              >
                Subject
              </label>
              <span
                id="subject-hint"
                className="mt-0.5 block font-mono text-[11px] text-subtle"
              >
                Role, collaboration, or project inquiry
              </span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={140}
                placeholder="Software Engineering Internship Inquiry"
                aria-describedby="subject-hint"
                data-error="subject-error"
                className="form-control mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle"
              />
              <div id="subject-error" className="error-msg">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                <span>Please provide a brief subject (at least 3 characters).</span>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-foreground"
              >
                Message
              </label>
              <span
                id="message-hint"
                className="mt-0.5 block font-mono text-[11px] text-subtle"
              >
                Minimum 10 characters
              </span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={3000}
                placeholder="Share context, timelines, or links..."
                aria-describedby="message-hint"
                data-error="message-error"
                className="form-control mt-1.5 w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-subtle"
              />
              <div id="message-error" className="error-msg">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" role="img" aria-label="Error" />
                <span>Please write a message of at least 10 characters.</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitState.status === "loading"}
                className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 text-xs font-medium text-background transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.status === "loading" ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitState.status === "success" && (
                <p
                  role="status"
                  className="font-mono text-xs text-green-700"
                >
                  {submitState.message}
                </p>
              )}

              {submitState.status === "error" && (
                <p
                  role="alert"
                  className="font-mono text-xs text-red-700"
                >
                  {submitState.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Toast confirmation for Copy Email */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-md border border-border bg-foreground px-3.5 py-2 font-mono text-xs text-background shadow-md transition-opacity duration-150 ${
          copied ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        Copied {profile.email} to clipboard
      </div>
    </section>
  );
}
