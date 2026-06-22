import Reveal from "./Reveal";
import { Leaf } from "./illustrations";

const NOTES = [
  {
    quote:
      "Always dry-run first. Preview every recipient, subject, and résumé before a single email leaves your machine.",
    label: "Principle 01",
  },
  {
    quote:
      "Quality over volume. Only reach people who publicly invited applications — keep batches small and relevant.",
    label: "Principle 02",
  },
  {
    quote:
      "Your résumé, every time. Each message goes out personalized, with your PDF attached automatically.",
    label: "Principle 03",
  },
];

export default function Notes() {
  return (
    <section className="border-y border-line bg-cream-deep/40">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <p className="text-center font-serif text-sm italic text-ink-soft">
          Notes from the road
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {NOTES.map((n, i) => (
            <Reveal key={n.label} delay={i * 110} className="h-full">
              <figure className="flex h-full flex-col rounded-xl border border-line bg-paper-card p-6">
                <Leaf className="h-6 w-6 text-accent/70" />
                <blockquote className="mt-3 flex-1 font-serif text-lg leading-7 text-ink">
                  “{n.quote}”
                </blockquote>
                <figcaption className="eyebrow mt-4">{n.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
