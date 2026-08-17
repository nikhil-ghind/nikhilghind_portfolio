import { profile } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";
import type { Credential } from "@/content/profile";

export function About() {
  const { about } = profile;

  return (
    <Section id="about" surface="panel">
      <Container>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <Heading html={about.heading} className="mb-14" />

        <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,280px)] md:gap-20">
          <div className="flex flex-col gap-6">
            {about.body.map((para, i) => (
              <p
                key={i}
                className="max-w-[62ch] font-serif text-lead leading-essay text-fg/85"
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
      <h3 className="eyebrow mb-4 border-b border-line/10 pb-3">{title}</h3>
      <ul className="flex flex-col gap-5">
        {items.map((c, i) => (
          <li key={i}>
            <p className="text-small text-fg">{c.title}</p>
            <p className="text-small text-dim">{c.org}</p>
            {c.window && <p className="eyebrow mt-1">{c.window}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
