import CopyButton from "./CopyButton";
import CommandText from "./CommandText";
import { GithubIcon, ArrowRightIcon } from "./icons";
import { REPO_URL } from "./site";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-90 w-190 max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background: "radial-gradient(closest-side, var(--secondary), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Ready to <span className="text-gradient">apply at scale</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">
          Clone the repo, add your Gmail App Password and résumé, and run your
          first dry-run in minutes. Free and open-source under the MIT License.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="glow inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-mono text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <GithubIcon className="h-4 w-4" />
            Get it on GitHub
          </a>
          <a
            href="#quickstart"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-bg-elevated px-5 py-3 font-mono text-sm text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            Read the quickstart
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>

        <div className="mx-auto mt-7 flex max-w-sm items-center gap-3 rounded-lg border border-border bg-terminal-bg px-4 py-3 text-left font-mono text-sm">
          <code className="min-w-0 flex-1 truncate whitespace-pre text-foreground">
            <span className="select-none text-primary">$ </span>
            <CommandText value="jobapply login" />
          </code>
          <CopyButton value="jobapply login" />
        </div>
      </div>
    </section>
  );
}
