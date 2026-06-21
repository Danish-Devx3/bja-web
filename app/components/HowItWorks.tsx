import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CommandText from "./CommandText";
import { ArrowRightIcon, LockIcon, SearchIcon, MailIcon } from "./icons";

const STEPS = [
  {
    n: "01",
    cmd: "jobapply login",
    Icon: LockIcon,
    title: "Sign in once",
    body: "Opens a real browser and saves your LinkedIn session — 2FA included. The scraper reuses it, so you only log in once per machine.",
  },
  {
    n: "02",
    cmd: "jobapply scrape <url>",
    Icon: SearchIcon,
    title: "Collect emails",
    body: "Auto-scrolls a LinkedIn Posts search, expands “show more”, extracts emails with a regex, and de-dupes them to your target count → JSON.",
  },
  {
    n: "03",
    cmd: "jobapply apply",
    Icon: MailIcon,
    title: "Send applications",
    body: "Sends your HTML email + résumé in concurrent batches over Gmail SMTP, retrying transient failures. Always --dry-run first to preview.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="One pipeline, three commands"
          subtitle="Each command hands off to the next. The shared browser profile means login is a one-time step."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 120} className="relative h-full">
              <article className="flex h-full flex-col rounded-xl border border-border bg-bg-elevated/50 p-6 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-border-strong bg-terminal-bg text-primary">
                    <step.Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-3xl font-semibold text-border-strong">
                    {step.n}
                  </span>
                </div>

                <code className="mt-5 inline-block w-fit whitespace-pre rounded-md border border-border bg-terminal-bg px-2.5 py-1 font-mono text-xs">
                  <span className="select-none text-primary">$ </span>
                  <CommandText value={step.cmd} />
                </code>

                <h3 className="mt-4 text-lg font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
              </article>

              {i < STEPS.length - 1 ? (
                <span
                  aria-hidden
                  className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-border-strong lg:block"
                >
                  <ArrowRightIcon className="h-6 w-6" />
                </span>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
