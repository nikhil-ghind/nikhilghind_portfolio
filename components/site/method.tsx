import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Container, Eyebrow, Heading, Lead, Section } from "./primitives";

const stateStyles = {
  earned: { dot: "bg-ink", label: "text-ink-60" },
  investing: { dot: "bg-accent", label: "text-accent" },
  next: { dot: "bg-transparent border border-ink-subtle", label: "text-ink-50" },
} as const;

/** Skill timeline: what's earned, what's in progress, what's next. */
export function Method() {
  const { method } = profile;
  if (!method.phases.length) return null;

  return (
    <Section id="method" surface="alt">
      <Container>
        <Eyebrow>{method.eyebrow}</Eyebrow>
        <Heading html={method.heading} className="mb-5" />
        <Lead className="mb-16 text-ink-70">{method.lead}</Lead>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {method.phases.map((p) => {
            const s = stateStyles[p.state];
            return (
              <li key={p.phase} className="border-t border-line pt-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className={cn("h-2 w-2 shrink-0 rounded-pill", s.dot)}
                  />
                  <span
                    className={cn(
                      "font-mono text-nano uppercase tracking-code",
                      s.label
                    )}
                  >
                    {p.phase}
                  </span>
                  <span className="ml-auto font-mono text-nano tracking-code text-ink-40">
                    {p.window}
                  </span>
                </div>
                <ul className="flex flex-col gap-2">
                  {p.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-small text-ink-70"
                    >
                      <span className="mt-[0.6em] h-px w-2.5 shrink-0 bg-ink-subtle" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
