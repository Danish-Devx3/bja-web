import Reveal from "./Reveal";
import CopyButton from "./CopyButton";
import { Eyebrow } from "./ui";
import { ArrowRightIcon } from "./icons";

const STEPS = [
  { cmd: "jobapply login", note: "sign in once" },
  { cmd: "jobapply scrape <url>", note: "collect emails" },
  { cmd: "jobapply apply", note: "send applications" },
];

export default function GetDirections() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <div className="paper-frame paper-grain px-6 py-12 text-center sm:px-12">
            <Eyebrow className="justify-center">Our story</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Get directions on the road to your next job
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-soft">
              Your journey through a job search is a winding one. jobapply turns
              the long, manual slog of finding hiring posts and emailing them
              one by one into three short commands you can run from your
              terminal. Here is the whole map — start to finish.
            </p>

            {/* the route */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <div key={s.cmd} className="relative">
                  <div className="rounded-xl border border-line bg-paper px-4 py-5 text-left">
                    <span className="eyebrow">Step {i + 1}</span>
                    <div className="mt-2 flex items-center gap-2">
                      <code className="min-w-0 flex-1 truncate font-mono text-sm text-ink">
                        <span className="text-primary">$ </span>
                        {s.cmd}
                      </code>
                      {i === 0 ? <CopyButton value="jobapply login" /> : null}
                    </div>
                    <p className="mt-2 text-xs text-ink-soft">{s.note}</p>
                  </div>
                  {i < STEPS.length - 1 ? (
                    <ArrowRightIcon
                      aria-hidden
                      className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-line-strong sm:block"
                    />
                  ) : null}
                </div>
              ))}
            </div>

            <p className="mt-10 font-serif text-lg italic text-ink-soft">
              — built for job-seekers, by a job-seeker
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
