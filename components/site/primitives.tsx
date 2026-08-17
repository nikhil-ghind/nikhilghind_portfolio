import { cn } from "@/lib/utils";
import Link from "next/link";

/* ------------------------------------------------------------------ layout */

export function Container({
  className,
  narrow,
  children,
}: {
  className?: string;
  narrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-pad-x",
        narrow ? "max-w-narrow" : "max-w-container",
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Section wrapper. `surface` picks one of the three ground tones from the
 * token set: the page cream, the lighter alt band, or the elevated paper card.
 */
export function Section({
  id,
  surface = "base",
  className,
  children,
}: {
  id?: string;
  surface?: "base" | "alt" | "paper";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-section",
        surface === "alt" && "bg-surface-alt",
        surface === "paper" && "bg-surface-paper",
        surface !== "base" && "border-y border-line",
        className
      )}
    >
      {children}
    </section>
  );
}

/* -------------------------------------------------------------- typography */

/** The "// LABEL" mono eyebrow. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow mb-4", className)}>{children}</p>;
}

/**
 * Renders copy that may contain <em> for accent emphasis.
 * Content comes from our own content/ files, never user input.
 */
export function Rich({
  as: Tag = "span",
  html,
  className,
}: {
  as?: keyof JSX.IntrinsicElements;
  html: string;
  className?: string;
}) {
  const T = Tag as any;
  return (
    <T
      className={cn("[&_em]:not-italic [&_em]:font-normal [&_em]:text-accent", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function Heading({
  html,
  level = 2,
  className,
}: {
  html: string;
  level?: 1 | 2 | 3;
  className?: string;
}) {
  const Tag = (`h${level}` as const);
  return (
    <Rich
      as={Tag}
      html={html}
      className={cn(
        "font-sans font-semibold text-ink tracking-snug",
        level === 1 ? "text-hero" : level === 2 ? "text-h1" : "text-h3",
        className
      )}
    />
  );
}

export function Lead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("max-w-[62ch] text-lead text-ink-body", className)}>
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ button */

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const classes = cn(
    "group inline-flex h-11 items-center gap-2.5 rounded-pill border px-6",
    "text-small font-semibold tracking-snug",
    "transition-colors duration-fast ease-standard",
    variant === "primary"
      ? "border-accent bg-accent text-accent-ink hover:border-accent-deep hover:bg-accent-deep"
      : "border-line bg-transparent text-ink hover:border-ink-50 hover:bg-surface-elevated-2",
    className
  );

  const inner = (
    <>
      {children}
      <span
        aria-hidden
        className="transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
      >
        &#8594;
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer noopener">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/* -------------------------------------------------------------------- misc */

/** Small mono chip, used for stack tags. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-pill border border-line bg-surface-elevated-2 px-2.5 py-1 font-mono text-nano uppercase tracking-code text-ink-70">
      {children}
    </span>
  );
}

/** Label above a value, in the case-study meta column. */
export function MetaBlock({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-nano uppercase tracking-code text-ink-50">
        {label}
      </p>
      <p className={cn("text-small", accent ? "text-accent" : "text-ink-85")}>{value}</p>
    </div>
  );
}
