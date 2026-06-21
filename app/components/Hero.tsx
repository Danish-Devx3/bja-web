import TerminalAnimation from "./TerminalAnimation";
import CopyButton from "./CopyButton";
import CommandText from "./CommandText";
import { ArrowRightIcon, GithubIcon } from "./icons";
import { REPO_URL } from "./site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient backdrop */}
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-105 w-205 max-w-full -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(closest-side, var(--primary), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-elevated/70 px-3 py-1 font-mono text-xs text-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Node.js CLI · login → scrape → apply
          </span>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Apply to hundreds of jobs
            <br className="hidden sm:block" /> from your{" "}
            <span className="text-gradient">terminal</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            <span className="font-mono text-foreground">jobapply</span> scrapes
            hiring emails from LinkedIn Posts and sends a personalized
            application — with your résumé attached — to all of them, in
            batches. Three commands, one pipeline.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#quickstart"
              className="glow inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-mono text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              Get started
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-bg-elevated px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <GithubIcon className="h-4 w-4" />
              Star on GitHub
            </a>
          </div>

          <div className="mt-6 flex max-w-md items-center gap-3 rounded-lg border border-border bg-terminal-bg px-4 py-3 font-mono text-sm">
            <code className="min-w-0 flex-1 truncate whitespace-pre text-foreground">
              <span className="select-none text-primary">$ </span>
              <CommandText value="git clone …/Bulk-Job-Applying && npm i" />
            </code>
            <CopyButton value="git clone https://github.com/Danish-Devx3/Bulk-Job-Applying.git && cd Bulk-Job-Applying && npm install" />
          </div>
        </div>

        <div className="relative">
          <TerminalAnimation />
        </div>
      </div>
    </section>
  );
}
