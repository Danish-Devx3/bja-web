"use client";

import { useEffect, useState } from "react";
import { GithubIcon, MenuIcon, CloseIcon } from "./icons";
import { NAV_LINKS, REPO_URL } from "./site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = NAV_LINKS.map((l) =>
      document.getElementById(l.href.slice(1)),
    ).filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors ${
        scrolled
          ? "border-border bg-background/80"
          : "border-transparent bg-background/40"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2 font-mono text-sm font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-md border border-border-strong bg-bg-elevated text-primary">
            $
          </span>
          <span className="text-foreground">
            jobapply
            <span className="cursor ml-0.5 align-middle" aria-hidden>
              ▏
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-sm md:flex">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none ${
                  isActive ? "text-primary" : "text-muted"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-1.5 left-0 h-px bg-primary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="hidden items-center gap-2 rounded-lg border border-border-strong bg-bg-elevated px-3.5 py-2 font-mono text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-border-strong bg-bg-elevated text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 md:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* mobile panel */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-border bg-background/95 transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-80" : "max-h-0 border-t-0"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 font-mono text-sm">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-md px-2 py-2.5 transition-colors hover:bg-bg-elevated hover:text-primary ${
                  isActive ? "bg-bg-elevated text-primary" : "text-muted"
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center gap-2 rounded-md px-2 py-2.5 text-foreground hover:text-primary"
          >
            <GithubIcon className="h-4 w-4" />
            View on GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
