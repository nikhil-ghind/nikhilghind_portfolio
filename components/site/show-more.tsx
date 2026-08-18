"use client";

import { cn } from "@/lib/utils";

/**
 * Mobile-only "show more" toggle.
 *
 * Long card grids are fine on a wide screen and a very long scroll on a phone,
 * so below `sm` we cap how many cards are visible and offer this control.
 *
 * The hidden cards stay in the DOM and are hidden with CSS, so the full list
 * is still present for search engines and for anyone without JavaScript — the
 * only thing lost without JS is the ability to expand, and `sm:` and up shows
 * everything regardless.
 */
export function ShowMore({
  expanded,
  onToggle,
  hiddenCount,
  noun,
}: {
  expanded: boolean;
  onToggle: () => void;
  hiddenCount: number;
  noun: string;
}) {
  if (hiddenCount <= 0) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      className={cn(
        "mt-6 flex h-10 w-full items-center justify-center gap-2.5 border border-line/15",
        "font-mono text-nano uppercase tracking-code text-fg",
        "transition-colors duration-300 hover:border-line/35 hover:bg-line/[0.03]",
        "sm:hidden"
      )}
    >
      {expanded ? "Show fewer" : `Show ${hiddenCount} more ${noun}`}
      <span
        aria-hidden
        className={cn(
          "transition-transform duration-300",
          expanded && "rotate-180"
        )}
      >
        &#8595;
      </span>
    </button>
  );
}

/** Class applied to a card that is hidden on mobile while collapsed. */
export const MOBILE_HIDDEN = "hidden sm:flex";
