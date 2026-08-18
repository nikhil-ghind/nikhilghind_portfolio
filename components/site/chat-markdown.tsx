import { Fragment } from "react";

/**
 * Minimal markdown renderer for assistant replies.
 *
 * Handles only what the model actually emits in chat: bullet lists, **bold**,
 * `code`, and paragraphs. Deliberately not a full markdown library — this is a
 * few hundred bytes instead of tens of kilobytes, and the surface it has to
 * cover is small and known.
 *
 * Builds React elements rather than setting innerHTML. The text comes from a
 * language model, so it should never be handed to the DOM as markup.
 */

/** Splits a line into bold / code / plain runs. */
function inline(text: string, keyPrefix: string) {
  const parts: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;

  while ((m = pattern.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];

    if (token.startsWith("**")) {
      parts.push(
        <strong key={`${keyPrefix}-b${i}`} className="font-medium text-fg">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      parts.push(
        <code
          key={`${keyPrefix}-c${i}`}
          className="rounded-sm border border-line/12 bg-line/[0.05] px-1 py-px font-mono text-[0.92em] text-fg"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    last = m.index + token.length;
    i += 1;
  }

  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function ChatMarkdown({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];

  const flushBullets = () => {
    if (!bullets.length) return;
    const items = bullets;
    bullets = [];
    blocks.push(
      <ul
        key={`ul-${blocks.length}`}
        className="flex flex-col gap-1.5 pl-0.5"
      >
        {items.map((b, i) => (
          <li key={i} className="flex gap-2.5">
            <span
              className="mt-[0.6em] h-px w-2 shrink-0 bg-dim/60"
              aria-hidden
            />
            <span>{inline(b, `li${blocks.length}-${i}`)}</span>
          </li>
        ))}
      </ul>
    );
  };

  for (const raw of lines) {
    const line = raw.trim();
    const bullet = line.match(/^[*-]\s+(.*)$/);

    if (bullet) {
      bullets.push(bullet[1]);
      continue;
    }
    flushBullets();
    if (!line) continue;

    blocks.push(
      <p key={`p-${blocks.length}`}>{inline(line, `p${blocks.length}`)}</p>
    );
  }
  flushBullets();

  return (
    <div className="flex flex-col gap-2.5">
      {blocks.map((b, i) => (
        <Fragment key={i}>{b}</Fragment>
      ))}
    </div>
  );
}
