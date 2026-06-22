import Reveal from "./Reveal";
import { Eyebrow } from "./ui";
import {
  Gate,
  Magnifier,
  Telescope,
  Envelopes,
  Compass,
  Signpost,
} from "./illustrations";

const FEATURES = [
  {
    Illo: Gate,
    title: "Persistent login",
    body: "Sign in once in a real browser — 2FA supported. The session is saved and reused on every run.",
  },
  {
    Illo: Magnifier,
    title: "Smart scraper",
    body: "Auto-scrolls the feed, expands collapsed posts, extracts emails, and de-dupes to your target count.",
  },
  {
    Illo: Telescope,
    title: "Dry-run preview",
    body: "See every recipient, subject, and résumé before anything sends. Nothing leaves your machine first.",
  },
  {
    Illo: Envelopes,
    title: "Personalized batches",
    body: "Polished HTML emails with your résumé attached, sent in concurrent batches with automatic retries.",
  },
  {
    Illo: Compass,
    title: "Live terminal UI",
    body: "Progress bars and per-item logging while you scrape and send, with a clean Ctrl-C summary.",
  },
  {
    Illo: Signpost,
    title: "Responsible by design",
    body: "Built for personal job-seeking — small volumes, real recipients, honoring opt-outs and sending limits.",
  },
];

export default function ProductFeatures() {
  return (
    <section id="product" className="scroll-mt-24 border-y border-line bg-sage/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Our product</Eyebrow>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            It’s ok to stop and ask for directions
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-soft">
            jobapply does the tedious parts and keeps you in control of the
            important ones. Here’s everything packed into the CLI.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 100} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-paper-card p-6 transition-transform hover:-translate-y-0.5">
                <span className="grid h-14 w-14 place-items-center rounded-xl border border-line bg-paper">
                  <f.Illo className="h-8 w-8 text-ink/80" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
