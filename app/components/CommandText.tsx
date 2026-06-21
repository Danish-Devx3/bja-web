/**
 * Pure component (no "use client") — renders a shell command with terminal-style
 * syntax highlighting. Safe to import into both Server and Client components.
 *
 *   program → green/bold   subcommand → cyan   flag → yellow
 *   "string" → magenta     path / url → blue   operator (&& | >) → muted
 */

type Token = { text: string; cls: string };

const PROGRAM = "text-ansi-green font-semibold";
const SUBCMD = "text-ansi-cyan";
const FLAG = "text-ansi-yellow";
const STRING = "text-ansi-magenta";
const PATH = "text-ansi-blue";
const OPERATOR = "text-muted";
const ARG = "text-foreground";

const OP_RE = /^(&&|\|\||\||>>|>|<|;)$/;

function looksLikePath(word: string): boolean {
  return (
    word.includes("/") ||
    /^\.{1,2}\//.test(word) ||
    /^\.[a-z0-9]/i.test(word) ||
    /\.[a-z0-9]{1,5}$/i.test(word)
  );
}

export function tokenizeCommand(input: string): Token[] {
  // Capture: quoted strings | operators | runs of whitespace | other tokens
  const re = /("[^"]*"|'[^']*'|&&|\|\||\||>>|>|<|;|\s+|[^\s]+)/g;
  const tokens: Token[] = [];
  let wordPos = 0; // index of bare words within the current command segment
  let match: RegExpExecArray | null;

  while ((match = re.exec(input)) !== null) {
    const raw = match[0];

    if (/^\s+$/.test(raw)) {
      tokens.push({ text: raw, cls: "" });
      continue;
    }
    if (/^["']/.test(raw)) {
      tokens.push({ text: raw, cls: STRING });
      continue;
    }
    if (OP_RE.test(raw)) {
      tokens.push({ text: raw, cls: OPERATOR });
      wordPos = 0; // next bare word starts a new command
      continue;
    }
    if (raw.startsWith("-")) {
      tokens.push({ text: raw, cls: FLAG });
      continue;
    }

    // bare word
    let cls: string;
    if (wordPos === 0) cls = PROGRAM;
    else if (looksLikePath(raw)) cls = PATH;
    else if (wordPos === 1) cls = SUBCMD;
    else cls = ARG;
    wordPos++;
    tokens.push({ text: raw, cls });
  }

  return tokens;
}

export default function CommandText({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const tokens = tokenizeCommand(value);
  return (
    <span className={className}>
      {tokens.map((tok, i) =>
        tok.cls ? (
          <span key={i} className={tok.cls}>
            {tok.text}
          </span>
        ) : (
          <span key={i}>{tok.text}</span>
        ),
      )}
    </span>
  );
}
