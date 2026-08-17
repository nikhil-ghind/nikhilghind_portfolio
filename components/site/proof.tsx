import { profile } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";

/** Thin text-only credibility row that sits directly under the hero. */
export function TrustRow() {
  const { trust } = profile;
  if (!trust.items.length) return null;

  return (
    <div className="border-y border-line bg-surface-alt py-6">
      <Container className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className="font-mono text-nano uppercase tracking-code text-ink-50">
          {trust.label}
        </span>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {trust.items.map((item, i) => (
            <li key={item} className="flex items-center gap-4">
              {i > 0 && (
                <span className="text-ink-subtle" aria-hidden>
                  ·
                </span>
              )}
              <span className="text-small text-ink-70">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

/** The signature metric strip — hard numbers under a plain heading. */
export function Proof() {
  const { proof } = profile;
  if (!proof.metrics.length) return null;

  return (
    <Section id="proof">
      <Container>
        <Eyebrow>{proof.eyebrow}</Eyebrow>
        <Heading html={proof.heading} className="mb-12" />

        <dl className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
          {proof.metrics.map((m, i) => (
            <div
              key={i}
              className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className="font-display text-[clamp(28px,4vw,40px)] font-semibold leading-none tracking-tight text-ink">
                {m.value}
              </dd>
              <dt className="mt-2.5 font-mono text-nano uppercase tracking-code text-ink-60">
                {m.label}
              </dt>
              {m.note && (
                <p className="mt-2 text-micro text-ink-50">{m.note}</p>
              )}
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
