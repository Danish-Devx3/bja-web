import Reveal from "./Reveal";
import { Eyebrow } from "./ui";
import {
  Gate,
  Magnifier,
  Telescope,
  Envelopes,
  Compass,
  Pin,
} from "./illustrations";

const STEPS = [
  {
    n: "01",
    title: "Sign in once",
    body: "Open a real browser and sign in to LinkedIn — 2FA included. jobapply saves the session to user_data/ and reuses it, so you only log in once per machine.",
    cmd: "jobapply login",
    Illo: Gate,
    tint: "bg-sage",
  },
  {
    n: "02",
    title: "Map the market",
    body: "Point it at a LinkedIn Posts search. jobapply auto-scrolls the feed, expands collapsed posts, extracts emails with a regex, and de-dupes them up to your target.",
    cmd: "jobapply scrape <url> -t 70",
    Illo: Magnifier,
    tint: "bg-peach",
  },
  {
    n: "03",
    title: "Preview before you send",
    body: "Run a dry-run to see exactly who you’d email, with which subject and résumé. Nothing leaves your machine until you say so.",
    cmd: "jobapply apply --dry-run",
    Illo: Telescope,
    tint: "bg-sky",
  },
  {
    n: "04",
    title: "Send in batches",
    body: "Personalized HTML emails with your résumé attached, delivered over Gmail SMTP in concurrent batches — with automatic exponential-backoff retries.",
    cmd: "jobapply apply",
    Illo: Envelopes,
    tint: "bg-cream-deep",
  },
  {
    n: "05",
    title: "Track every step",
    body: "A live terminal UI with progress bars and per-item logging keeps you oriented, and a clean Ctrl-C summary tells you exactly what was sent.",
    cmd: "✓ 70 sent · 0 failed",
    Illo: Compass,
    tint: "bg-sage",
  },
];

function IlloPanel({
  Illo,
  tint,
}: {
  Illo: (typeof STEPS)[number]["Illo"];
  tint: string;
}) {
  return (
    <div
      className={`grid place-items-center rounded-2xl border border-line ${tint} p-8`}
    >
      <Illo className="h-28 w-28 text-ink/80" />
    </div>
  );
}

function TextCell({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <div>
      <span className="font-serif text-4xl font-semibold text-line-strong">
        {step.n}
      </span>
      <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        {step.title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-7 text-ink-soft">
        {step.body}
      </p>
      <code className="mt-4 inline-block rounded-lg border border-line bg-paper-soft px-3 py-1.5 font-mono text-xs text-ink">
        <span className="text-primary">$ </span>
        {step.cmd}
      </code>
    </div>
  );
}

export default function Pathways() {
  return (
    <section id="pathways" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Our pathway</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Five steps to simplify
            <br className="hidden sm:block" /> your job search
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-soft">
            Each command hands off to the next. Follow the route from a cold
            search to a batch of personalized applications — confidently.
          </p>
        </div>

        <div className="relative mt-16">
          {/* dotted spine (desktop) */}
          <div
            aria-hidden
            className="absolute inset-y-4 left-1/2 hidden w-0.5 -translate-x-1/2 lg:block"
            style={{
              backgroundImage:
                "radial-gradient(circle, var(--line-strong) 1.5px, transparent 1.7px)",
              backgroundSize: "2px 13px",
              backgroundRepeat: "repeat-y",
            }}
          />

          <div className="flex flex-col gap-12 lg:gap-4">
            {STEPS.map((step, i) => {
              const even = i % 2 === 0;
              const illo = <IlloPanel Illo={step.Illo} tint={step.tint} />;
              const text = <TextCell step={step} />;
              return (
                <Reveal key={step.n}>
                  <div className="grid items-center gap-6 lg:grid-cols-[1fr_72px_1fr] lg:gap-8 lg:py-6">
                    <div className="lg:col-start-1">{even ? text : illo}</div>
                    <div className="hidden justify-center lg:col-start-2 lg:flex">
                      <Pin className="h-9 w-7 drop-shadow-sm" />
                    </div>
                    <div className="lg:col-start-3">{even ? illo : text}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
