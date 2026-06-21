import { GithubIcon } from "./icons";
import { NAV_LINKS, REPO_URL, LICENSE_URL } from "./site";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-soft/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2 font-mono text-sm font-semibold">
            <span className="grid h-7 w-7 place-items-center rounded-md border border-border-strong bg-bg-elevated text-primary">
              $
            </span>
            <span className="text-foreground">jobapply</span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
            A CLI for personal job-seeking. Scrape hiring emails, send
            personalized applications — responsibly.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-primary"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <a href={LICENSE_URL} target="_blank" rel="noreferrer noopener" className="hover:text-primary">
              MIT License
            </a>{" "}
            · © 2026 Danish Ansari
          </p>
          <p className="text-muted/80">
            Provided “as is”, without warranty. You are responsible for lawful
            use.
          </p>
        </div>
      </div>
    </footer>
  );
}
