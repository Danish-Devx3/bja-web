import Reveal from "./Reveal";
import { AlertIcon, ShieldIcon, MailIcon, GaugeIcon } from "./icons";

const RULES = [
  {
    Icon: ShieldIcon,
    title: "Respect LinkedIn’s terms",
    body: "Automated scraping may violate LinkedIn’s User Agreement and can get your account restricted. Scrape gently, with realistic limits, at your own risk.",
  },
  {
    Icon: MailIcon,
    title: "Follow anti-spam law",
    body: "Bulk cold email is regulated by CAN-SPAM, GDPR and others. Only contact people who publicly invited applications, identify yourself, and honor opt-outs.",
  },
  {
    Icon: GaugeIcon,
    title: "Stay within sending limits",
    body: "Respect Gmail’s daily sending caps. Keep volumes low and batches small to avoid throttling or suspension of your account.",
  },
  {
    Icon: AlertIcon,
    title: "Be relevant, not spammy",
    body: "This is for personal job-seeking — never purchased or harvested lists, never growth-hacking. Quality and relevance over raw volume.",
  },
];

export default function ResponsibleUse() {
  return (
    <section
      id="responsible-use"
      className="scroll-mt-24 border-y border-warning/25 bg-[color-mix(in_srgb,var(--warning)_6%,var(--background))] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-warning">
            <AlertIcon className="h-4 w-4" />
            Read this first
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Use this responsibly
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-strong">
            This tool automates two things that carry real responsibility —
            scraping and bulk email. You are solely responsible for how you use
            it. Use it ethically and legally; the author accepts no liability
            for misuse.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {RULES.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 110} className="h-full">
              <article className="flex h-full gap-4 rounded-xl border border-warning/25 bg-bg-elevated/40 p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-warning/30 bg-[color-mix(in_srgb,var(--warning)_10%,transparent)] text-warning">
                  <r.Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">
                    {r.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
