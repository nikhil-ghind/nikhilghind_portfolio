import { profile } from "@/content/profile";
import type { Decision } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";

/**
 * Trade-offs.
 *
 * Each row names what was chosen, what was rejected, why, and what the choice
 * cost. The rejected option is set in strikethrough beside the chosen one, so
 * the shape of the decision is legible before any of the prose is read.
 *
 * The cost line is the point: a trade-off with no downside is not a trade-off,
 * and listing it is what separates this from a list of preferences.
 */
export function Decisions() {
  const { decisions } = profile;
  if (!decisions.items.length) return null;

  return (
    <Section id="decisions">
      <Container>
        <Eyebrow>{decisions.eyebrow}</Eyebrow>
        <Heading html={decisions.heading} className="mb-14" />

        <ol className="flex flex-col">
          {decisions.items.map((d, i) => (
            <DecisionRow key={d.chose} decision={d} index={i} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function DecisionRow({
  decision: d,
  index,
}: {
  decision: Decision;
  index: number;
}) {
  return (
    <li className="group/dec grid gap-x-10 gap-y-4 border-t border-line/10 py-8 last:border-b md:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
      {/* the choice, stated as chosen over rejected */}
      <div>
        <p className="eyebrow mb-3">
          {String(index + 1).padStart(2, "0")} · {d.ref}
        </p>

        <p className="mb-1.5 text-body font-medium text-fg">{d.chose}</p>

        <p className="flex items-baseline gap-2 font-mono text-nano uppercase tracking-code text-dim">
          <span className="shrink-0">over</span>
          <span className="line-through decoration-dim/60">{d.over}</span>
        </p>
      </div>

      <div>
        <p className="mb-4 max-w-[62ch] text-small text-dim">{d.why}</p>

        <p className="flex max-w-[62ch] gap-2.5 text-small">
          <span
            className="mt-[0.15em] shrink-0 font-mono text-nano uppercase tracking-code"
            style={{ color: "var(--dg-drop)" }}
          >
            Cost
          </span>
          <span className="text-dim/85">{d.cost}</span>
        </p>
      </div>
    </li>
  );
}
