import SectionHeading from "./SectionHeading";
import CommandBlock from "./CommandBlock";
import Reveal from "./Reveal";

const SETUP = [
  {
    comment: "1 · clone and install",
    command: "git clone …/Bulk-Job-Applying && cd Bulk-Job-Applying && npm i",
    copy: "git clone https://github.com/Danish-Devx3/Bulk-Job-Applying.git && cd Bulk-Job-Applying && npm install",
  },
  {
    comment: "2 · expose the `jobapply` command on your PATH",
    command: "npm link",
    copy: "npm link",
  },
  {
    comment: "3 · add Gmail App Password to .env, drop your résumé in assets/",
    command: "cp .env.example .env",
    copy: "cp .env.example .env",
  },
];

const RUN = [
  {
    comment: "sign in to LinkedIn (opens a browser, 2FA supported)",
    command: "jobapply login",
    copy: "jobapply login",
  },
  {
    comment: "collect emails from a LinkedIn Posts search",
    command: 'jobapply scrape "<linkedin-posts-url>" -t 70',
    copy: 'jobapply scrape "https://www.linkedin.com/search/results/content/?keywords=hiring%20mern%20developer" -t 70',
  },
  {
    comment: "ALWAYS preview first — nothing is sent",
    command: "jobapply apply --dry-run",
    copy: "jobapply apply --dry-run",
  },
  {
    comment: "send for real",
    command: 'jobapply apply --resume "./assets/My Resume.pdf"',
    copy: 'jobapply apply --resume "./assets/My Resume.pdf"',
  },
];

export default function Quickstart() {
  return (
    <section id="quickstart" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Quickstart"
          title="From clone to first send"
          subtitle="Steps 1–3 are one-time setup. Then it’s login → scrape → apply on every run."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-xl border border-border bg-bg-elevated/40 p-5 sm:p-6">
              <h3 className="mb-4 font-mono text-sm text-secondary">
                # one-time setup
              </h3>
              <div className="flex flex-col gap-3">
                {SETUP.map((c) => (
                  <CommandBlock
                    key={c.command}
                    comment={c.comment}
                    command={c.command}
                    copyValue={c.copy}
                  />
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-muted">
                <span className="text-warning">!</span>{" "}
                <code className="font-mono text-muted-strong">EMAIL_PASS</code>{" "}
                must be a Gmail{" "}
                <span className="text-muted-strong">App Password</span> (16
                chars), not your normal password.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-xl border border-border bg-bg-elevated/40 p-5 sm:p-6">
              <h3 className="mb-4 font-mono text-sm text-secondary">
                # every run
              </h3>
              <div className="flex flex-col gap-3">
                {RUN.map((c) => (
                  <CommandBlock
                    key={c.command}
                    comment={c.comment}
                    command={c.command}
                    copyValue={c.copy}
                  />
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-muted">
                Use a <span className="text-muted-strong">Posts</span> search URL
                — hiring emails live in post text. Interrupt any run with{" "}
                <code className="font-mono text-muted-strong">Ctrl-C</code> for a
                clean partial summary.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
