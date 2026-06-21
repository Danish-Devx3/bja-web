import CopyButton from "./CopyButton";
import CommandText from "./CommandText";

/**
 * Server component: a single terminal-styled command line with a copy button.
 * The visible text and the copied value are passed as plain string props.
 */
export default function CommandBlock({
  command,
  comment,
  copyValue,
  className = "",
}: {
  command: string;
  comment?: string;
  copyValue?: string;
  className?: string;
}) {
  return (
    <div
      className={`group relative flex items-center gap-3 rounded-lg border border-border bg-terminal-bg px-4 py-3 font-mono text-sm ${className}`}
    >
      <div className="min-w-0 flex-1 overflow-x-auto">
        {comment ? (
          <p className="mb-1 truncate text-xs text-muted">
            <span className="text-muted/70">#</span> {comment}
          </p>
        ) : null}
        <code className="block whitespace-pre text-foreground">
          <span className="select-none text-primary">$ </span>
          <CommandText value={command} />
        </code>
      </div>
      <CopyButton value={copyValue ?? command} />
    </div>
  );
}
