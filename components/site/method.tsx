import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Chip, Container, Eyebrow, Heading, Lead, Section } from "./primitives";

/**
 * Skill timeline: earned / investing / next.
 * "Investing" is the one place the source site allows colour — a blue chip —
 * because it marks live, in-progress work rather than settled fact.
 */
export function Method() {
  const { method } = profile;
  if (!method.phases.length) return null;

  return (
    <Section id="method">
      <Container>
        <Eyebrow>{method.eyebrow}</Eyebrow>
        <Heading html={method.heading} className="mb-5" />
        <Lead className="mb-16">{method.lead}</Lead>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {method.phases.map((p) => (
            <li key={p.phase} className="border-t border-line/10 pt-6">
              <div className="mb-5 flex items-center gap-3">
                <span
                  aria-hidden
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-pill",
                    p.state === "earned" && "bg-accent",
                    p.state === "investing" && "bg-[#3b82f6]",
                    p.state === "next" && "border border-dim bg-transparent"
                  )}
                />
                <span className="eyebrow">{p.phase}</span>
                <span className="eyebrow ml-auto">{p.window}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {p.items.map((item) => (
                  <Chip
                    key={item}
                    variant={p.state === "investing" ? "invest" : "default"}
                  >
                    {item}
                  </Chip>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
