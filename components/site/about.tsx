import { profile } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";
import type { Credential } from "@/content/profile";

export function About() {
  const { about } = profile;

  return (
    <Section id="about">
      <Container>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <Heading html={about.heading} className="mb-12" />

        <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-20">
          <div className="flex flex-col gap-5">
            {about.body.map((para, i) => (
              <p
                key={i}
                className="max-w-[62ch] font-serif text-lead leading-essay text-ink-body"
              >
                {para}
              </p>
            ))}
          </div>

          <aside className="flex flex-col gap-10">
            <CredentialList title="Education" items={about.education} />
            <CredentialList title="Certifications" items={about.certifications} />
          </aside>
        </div>
      </Container>
    </Section>
  );
}

function CredentialList({
  title,
  items,
}: {
  title: string;
  items: Credential[];
}) {
  if (!items.length) return null;

  return (
    <div>
      <h3 className="mb-4 border-b border-line pb-2 font-mono text-nano uppercase tracking-code text-ink-50">
        {title}
      </h3>
      <ul className="flex flex-col gap-4">
        {items.map((c, i) => (
          <li key={i}>
            <p className="text-small font-semibold text-ink">{c.title}</p>
            <p className="text-small text-ink-60">{c.org}</p>
            {c.window && (
              <p className="mt-0.5 font-mono text-nano tracking-code text-ink-40">
                {c.window}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
