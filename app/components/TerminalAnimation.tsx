"use client";

import { useEffect, useState } from "react";
import CommandText from "./CommandText";

type Tone = "ok" | "info" | "muted" | "warn";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; tone: Tone }
  | { kind: "progress"; pct: number; label: string; target: number; tone: Tone };

type Output =
  | { kind: "out"; text: string; tone: Tone; delay?: number }
  | { kind: "progress"; label: string; target: number; tone: Tone };

type Command = { input: string; outputs: Output[] };

const COMMANDS: Command[] = [
  {
    input: "jobapply login",
    outputs: [
      { kind: "out", tone: "ok", text: "✔ Logged in to LinkedIn · session saved" },
    ],
  },
  {
    input: 'jobapply scrape "…/results/content" -t 50',
    outputs: [
      { kind: "out", tone: "muted", text: "⠙ scrolling feed · expanding posts…", delay: 650 },
      { kind: "progress", tone: "info", label: "emails", target: 50 },
      { kind: "out", tone: "ok", text: "✔ 50 unique → data/unique_emails.json" },
    ],
  },
  {
    input: "jobapply apply",
    outputs: [
      { kind: "out", tone: "muted", text: "→ verifying Gmail SMTP · batch size 5", delay: 600 },
      { kind: "progress", tone: "info", label: "sending", target: 50 },
      { kind: "out", tone: "ok", text: "✔ done · 50 sent · 0 failed" },
    ],
  },
];

const BAR_WIDTH = 16;

// Deterministic final frame — rendered on the server and on the first client
// render so hydration matches, and shown as-is when JS is off / motion is reduced.
const FINAL_HISTORY: Line[] = COMMANDS.flatMap((cmd) => [
  { kind: "cmd", text: cmd.input } as Line,
  ...cmd.outputs.map<Line>((o) =>
    o.kind === "progress"
      ? { kind: "progress", pct: 100, label: o.label, target: o.target, tone: o.tone }
      : { kind: "out", text: o.text, tone: o.tone },
  ),
]);

const toneClass: Record<Tone, string> = {
  ok: "text-primary",
  info: "text-secondary",
  muted: "text-muted",
  warn: "text-warning",
};

// Color the leading status glyph independently of the line tone.
const GLYPH_CLASS: Record<string, string> = {
  "✔": "text-ansi-green",
  "✖": "text-ansi-red",
  "→": "text-ansi-cyan",
  "⠙": "text-muted",
  "⠋": "text-muted",
};

/** Renders an output line: colored status glyph + body with digits highlighted. */
function OutputText({ text, tone }: { text: string; tone: Tone }) {
  const glyph = text[0];
  const glyphCls = GLYPH_CLASS[glyph];
  const body = glyphCls ? text.slice(1) : text;
  // split out digit runs so counts/percentages pop in blue
  const parts = body.split(/(\d+)/);
  return (
    <span className="whitespace-pre-wrap">
      {glyphCls ? <span className={glyphCls}>{glyph}</span> : null}
      {parts.map((p, i) =>
        /^\d+$/.test(p) ? (
          <span key={i} className="text-ansi-blue">
            {p}
          </span>
        ) : (
          <span key={i} className={toneClass[tone]}>
            {p}
          </span>
        ),
      )}
    </span>
  );
}

function ProgressLine({ pct, label, target, tone }: Extract<Line, { kind: "progress" }>) {
  const filled = Math.round((pct / 100) * BAR_WIDTH);
  const count = Math.round((pct / 100) * target);
  return (
    <span className="whitespace-pre">
      <span className="text-muted">{label.padEnd(8)}</span>
      <span className={toneClass[tone]}>{"█".repeat(filled)}</span>
      <span className="text-border-strong">{"░".repeat(BAR_WIDTH - filled)}</span>
      <span className="text-muted">
        {" "}
        {String(pct).padStart(3)}% · {count}/{target}
      </span>
    </span>
  );
}

function LineView({ line }: { line: Line }) {
  if (line.kind === "cmd") {
    return (
      <span className="whitespace-pre-wrap">
        <span className="select-none text-primary">$ </span>
        <CommandText value={line.text} />
      </span>
    );
  }
  if (line.kind === "progress") return <ProgressLine {...line} />;
  return <OutputText text={line.text} tone={line.tone} />;
}

export default function TerminalAnimation() {
  const [history, setHistory] = useState<Line[]>(FINAL_HISTORY);
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // keep the static final frame

    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const push = (line: Line) => setHistory((prev) => [...prev, line]);
    const setProgress = (pct: number) =>
      setHistory((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last && last.kind === "progress") next[next.length - 1] = { ...last, pct };
        return next;
      });

    async function play() {
      while (!cancelled) {
        setHistory([]);
        setPrompt("");
        await wait(650);

        for (const cmd of COMMANDS) {
          for (let i = 1; i <= cmd.input.length; i++) {
            if (cancelled) return;
            setPrompt(cmd.input.slice(0, i));
            await wait(26 + Math.random() * 46);
          }
          await wait(300);
          if (cancelled) return;
          push({ kind: "cmd", text: cmd.input });
          setPrompt("");
          await wait(230);

          for (const out of cmd.outputs) {
            if (cancelled) return;
            if (out.kind === "progress") {
              push({ kind: "progress", pct: 0, label: out.label, target: out.target, tone: out.tone });
              for (let p = 0; p <= 100; p += 4) {
                if (cancelled) return;
                setProgress(p);
                await wait(34);
              }
              await wait(280);
            } else {
              push({ kind: "out", text: out.text, tone: out.tone });
              await wait(out.delay ?? 420);
            }
          }
          await wait(520);
        }
        await wait(2600); // hold the completed session before looping
      }
    }

    play();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Animated demo: running jobapply login, then scrape, then apply — collecting 50 emails and sending 50 applications."
      className="terminal-window w-full"
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-border-strong/70 bg-terminal-bar px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-2 font-mono text-xs text-muted">jobapply — zsh</span>
      </div>

      {/* body — fixed height so the loop never causes layout shift */}
      <div className="flex h-80 flex-col justify-end gap-0.5 overflow-hidden px-4 py-3 font-mono text-[13px] leading-6 sm:h-85">
        {history.map((line, i) => (
          <LineView key={i} line={line} />
        ))}
        <span className="whitespace-pre-wrap">
          <span className="select-none text-primary">$ </span>
          <CommandText value={prompt} />
          <span className="cursor" aria-hidden>
            ▏
          </span>
        </span>
      </div>
    </div>
  );
}
