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
 * Section wrapper.
 * `surface` selects the ground tone: the page background, or the slightly
 * raised panel tone. The monochrome system leans on hairlines rather than
 * big blocks of contrast, so most sections stay on `base`.
 */
export function Section({
  id,
  surface = "base",
  divider = true,
  className,
  children,
}: {
  id?: string;
  surface?: "base" | "panel";
  divider?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 py-section",
        surface === "panel" && "bg-panel",
        divider && "border-t border-line/10",
        className
      )}
    >
      {children}
    </section>
  );
}

/* -------------------------------------------------------------- typography */

/** Mono uppercase micro-label. Content supplies any prefix, e.g. "DAT //". */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow mb-5", className)}>{children}</p>;
}

/**
 * Renders copy that may contain <em> for emphasis. In this monochrome system
 * emphasis is brightness, not hue: <em> lifts text to the accent (pure white
 * in dark mode, near-black in light).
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
      className={cn(
        "[&_em]:not-italic [&_em]:font-normal [&_em]:text-accent",
        className
      )}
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
  const Tag = `h${level}` as const;
  return (
    <Rich
      as={Tag}
      html={html}
      className={cn(
        "font-sans font-medium tracking-snugger text-fg",
        level === 1 ? "text-hero" : level === 2 ? "text-h1" : "text-h3",
        className
      )}
    />
  );
}

/**
 * Section lead. Most leads restate what the heading already says, so they can
 * be dropped on a phone to cut scroll — pass `secondary` where that is true.
 */
export function Lead({
  children,
  className,
  secondary,
}: {
  children: React.ReactNode;
  className?: string;
  secondary?: boolean;
}) {
  return (
    <p
      className={cn(
        "max-w-[62ch] text-lead text-dim",
        secondary && "hidden sm:block",
        className
      )}
    >
      {children}
    </p>
  );
}

/* --------------------------------------------------- structural frame + marks */

/** The four corner crosshair marks used on framed panels. */
export function Crosshairs() {
  return (
    <>
      <span className="crosshair ch-tl" aria-hidden />
      <span className="crosshair ch-tr" aria-hidden />
      <span className="crosshair ch-bl" aria-hidden />
      <span className="crosshair ch-br" aria-hidden />
    </>
  );
}

/**
 * Hairline-framed panel with corner crosshairs, and optionally a mono label
 * pinned onto the top border like an annotation on a technical drawing.
 */
export function Frame({
  label,
  className,
  children,
}: {
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("structural-border group", className)}>
      <Crosshairs />
      {label && <span className="tech-label -top-2 left-4">{label}</span>}
      {children}
    </div>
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
    "group inline-flex h-10 items-center gap-2.5 px-5",
    "font-mono text-nano uppercase tracking-code",
    "transition-colors duration-300 ease-standard",
    variant === "primary"
      ? "bg-accent text-base hover:bg-accent/85"
      : "border border-line/15 text-fg hover:border-line/35 hover:bg-line/[0.03]",
    className
  );

  const inner = (
    <>
      {children}
      <span
        aria-hidden
        className="transition-transform duration-300 ease-standard group-hover:translate-x-0.5"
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
export function Chip({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "invest";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 font-mono text-nano uppercase tracking-code",
        variant === "invest"
          ? "phase-chip-invest"
          : "border border-line/12 text-dim"
      )}
    >
      {children}
    </span>
  );
}

/** Label above a value, in the project meta column. */
export function MetaBlock({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <p className="eyebrow mb-2">{label}</p>
      <p className={cn("text-small", accent ? "text-accent" : "text-fg/80")}>
        {value}
      </p>
    </div>
  );
}
