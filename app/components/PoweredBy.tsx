const STACK = [
  "Node.js",
  "Puppeteer",
  "Nodemailer",
  "Commander",
  "chalk",
  "cli-progress",
];

export default function PoweredBy() {
  return (
    <section className="border-y border-line bg-paper-soft/50">
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        <p className="text-center font-serif text-sm italic text-ink-faint">
          Built with
        </p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-ink-faint">
          {STACK.map((item) => (
            <li
              key={item}
              className="font-serif text-lg font-medium tracking-tight transition-colors hover:text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
