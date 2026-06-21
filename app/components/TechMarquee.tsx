const STACK = [
  "MIT licensed",
  "Node.js ≥ 18",
  "Puppeteer",
  "Nodemailer · Gmail SMTP",
  "Commander",
  "chalk · cli-progress",
];

export default function TechMarquee() {
  return (
    <section aria-label="Built with" className="border-y border-border bg-bg-soft/40">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 font-mono text-xs text-muted sm:text-sm">
          {STACK.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-bg-elevated/60 px-3.5 py-1.5"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
