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
        <Lead className="mb-16">{experience.lead}</Lead>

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
      <div className="md:pl-8">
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
        <p className="mb-4 max-w-[62ch] text-small text-dim">{entry.summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {entry.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>
    </li>
  );
}
