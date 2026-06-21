import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  LockIcon,
  SearchIcon,
  LayersIcon,
  EyeIcon,
  GaugeIcon,
  MailIcon,
} from "./icons";

const FEATURES = [
  {
    Icon: LockIcon,
    title: "Persistent login",
    body: "Sign in once in a real browser — 2FA supported. The session is saved to user_data/ and reused on every run.",
  },
  {
    Icon: SearchIcon,
    title: "Smart scraper",
    body: "Auto-scrolls the feed, expands collapsed posts, extracts emails with a regex, and de-dupes until it hits your target.",
  },
  {
    Icon: LayersIcon,
    title: "Concurrent bulk send",
    body: "Emails go out in configurable batches with automatic exponential-backoff retries on transient SMTP failures.",
  },
  {
    Icon: EyeIcon,
    title: "Dry-run preview",
    body: "See exactly who you’d email, with which subject and résumé, before a single message is sent. Nothing leaves your machine.",
  },
  {
    Icon: GaugeIcon,
    title: "Live terminal UI",
    body: "Progress bars and per-item logging for scraping and sending, with a clean Ctrl-C summary — built on chalk + cli-progress.",
  },
  {
    Icon: MailIcon,
    title: "Personalized email",
    body: "A polished HTML email with your résumé attached to every message. Override the subject per run; edit the body in one file.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-24 border-t border-border bg-bg-soft/30 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Features"
          title="Everything the CLI does"
          subtitle="A focused tool for personal job-seeking — fast to run, honest about its limits."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 110} className="h-full">
              <article className="group h-full rounded-xl border border-border bg-bg-elevated/50 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-border-strong bg-terminal-bg text-primary transition-colors group-hover:text-secondary">
                  <f.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
