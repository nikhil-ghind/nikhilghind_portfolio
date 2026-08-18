import Link from "next/link";
import { profile } from "@/content/profile";
import type { TimelineEntry } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Chip, Container, Eyebrow, Heading, Lead, Section } from "./primitives";

/**
 * Career timeline.
 *
 * A single rail with a node per position, running from the incoming role down
 * to the earliest. Each entry carries only the arc — org, title, window, one
 * line of what the job was. The systems that came out of it live in the
 * Professional work section, so this never turns back into a résumé.
 */
export function Experience() {
  const { experience } = profile;
  if (!experience.timeline.length) return null;

  return (
    <Section id="experience">
      <Container>
        <Eyebrow>{experience.eyebrow}</Eyebrow>
        <Heading html={experience.heading} className="mb-5" />
        <Lead secondary className="mb-16">{experience.lead}</Lead>

        <ol className="relative">
          {/* the rail */}
          <span
            className="absolute bottom-4 left-[7px] top-3 w-px bg-line/12 md:left-[calc(180px+7px)]"
            aria-hidden
          />
          {experience.timeline.map((entry) => (
            <TimelineRow key={entry.id} entry={entry} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const isIncoming = entry.state === "incoming";
  const isCurrent = entry.state === "current";

  return (
    <li className="group/entry relative grid gap-y-2 pb-12 pl-8 last:pb-0 md:grid-cols-[180px_1fr] md:gap-x-8 md:pl-0">
      {/* left rail column: the window */}
      <div className="md:pr-8 md:text-right">
        <span
          className={cn(
            "font-mono text-nano uppercase tracking-code",
            isCurrent || isIncoming ? "text-fg" : "text-dim"
          )}
        >
          {entry.window}
        </span>
      </div>

      {/* node on the rail */}
      <span
        className={cn(
          "absolute left-0 top-[5px] flex h-[15px] w-[15px] items-center justify-center md:left-[180px]",
          "transition-transform duration-300 group-hover/entry:scale-110"
        )}
        aria-hidden
      >
        <span className="absolute inset-0 rounded-pill bg-base" />
        <span
          className={cn(
            "relative h-2 w-2 rounded-pill transition-colors duration-300",
            isCurrent && "bg-accent",
            isIncoming && "border border-dashed border-dim bg-transparent",
            entry.state === "past" && "bg-dim group-hover/entry:bg-fg"
          )}
        />
        {isCurrent && (
          <span className="absolute inset-0 animate-ping rounded-pill bg-accent/25" />
        )}
      </span>

      {/* content */}
      <div className="grid gap-x-10 gap-y-6 md:pl-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,260px)]">
        <div>
          <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {entry.href ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group/org inline-flex items-baseline gap-1.5 text-h3 font-medium tracking-snug text-fg transition-colors duration-300 hover:text-accent"
            >
              {entry.org}
              <span aria-hidden className="text-nano text-dim">
                &#8599;
              </span>
            </a>
          ) : (
            <h3 className="text-h3 font-medium tracking-snug text-fg">
              {entry.org}
            </h3>
          )}

          {(isCurrent || isIncoming) && (
            <span className="eyebrow border border-line/15 px-2 py-0.5">
              {isCurrent ? "Current" : "Incoming"}
            </span>
          )}
        </div>

          <p className="mb-3 text-small text-fg/85">{entry.title}</p>
          <p className="mb-4 max-w-[54ch] text-small text-dim">
            {entry.summary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {entry.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </div>

        <ShippedColumn entry={entry} />
      </div>
    </li>
  );
}

/**
 * Right-hand column of a timeline row. For a finished role it lists what
 * shipped, pulled from the professional projects that name it, so the arc and
 * the output sit side by side. For a role that has not started it lists scope
 * instead, which keeps the column from reading as an achievement.
 */
function ShippedColumn({ entry }: { entry: TimelineEntry }) {
  const shipped = profile.professionalProjects.items.filter(
    (p) => p.roleId === entry.id
  );

  if (entry.scope?.length) {
    return (
      <div className="lg:border-l lg:border-line/10 lg:pl-8">
        <p className="eyebrow mb-3">Scope</p>
        <ul className="flex flex-col gap-2">
          {entry.scope.map((item) => (
            <li key={item} className="flex gap-2.5 text-small text-dim">
              <span
                className="mt-[0.65em] h-px w-2.5 shrink-0 bg-dim/60"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (!shipped.length) return null;

  return (
    <div className="lg:border-l lg:border-line/10 lg:pl-8">
      <p className="eyebrow mb-3">
        Shipped · {String(shipped.length).padStart(2, "0")}
      </p>
      <ul className="flex flex-col gap-2.5">
        {shipped.map((p) => (
          <li key={p.title}>
            <Link
              href="#professional"
              className="group/ship block transition-colors duration-300"
            >
              <span className="block text-small text-fg/85 transition-colors duration-300 group-hover/ship:text-fg">
                {p.title}
              </span>
              <span
                className="mt-0.5 block font-mono text-nano"
                style={{ color: "var(--dg-commit)" }}
              >
                {p.outcome}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
