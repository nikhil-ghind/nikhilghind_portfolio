import { profile } from "@/content/profile";
import { Container, Crosshairs, Eyebrow, Heading, Section } from "./primitives";

/** Thin text-only credibility row that sits directly under the hero. */
export function TrustRow() {
  const { trust } = profile;
  if (!trust.items.length) return null;

  return (
    <div className="border-y border-line/10 py-5">
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="eyebrow">{trust.label}</span>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {trust.items.map((item, i) => (
            <li key={item.label} className="flex items-center gap-5">
              {i > 0 && (
                <span className="text-dim/50" aria-hidden>
                  ·
                </span>
              )}
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 hover:text-fg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

/**
 * Metric strip — hard numbers in framed cards with corner crosshairs. This is
 * the source site's strongest device, so it stays visually loud.
 */
export function Proof() {
  const { proof } = profile;
  if (!proof.metrics.length) return null;

  return (
    <Section id="proof" divider={false}>
      <Container>
        <Eyebrow>{proof.eyebrow}</Eyebrow>
        <Heading html={proof.heading} className="mb-14" />

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proof.metrics.map((m, i) => (
            <div
              key={i}
              className="metric-card structural-border group p-6"
            >
              <Crosshairs />
              <dd className="font-display text-[clamp(30px,4vw,44px)] font-medium leading-none tracking-tight text-fg">
                {m.value}
              </dd>
              <dt className="eyebrow mt-4">{m.label}</dt>
              {m.note && <p className="mt-3 text-small text-dim">{m.note}</p>}
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
