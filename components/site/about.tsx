import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { Container, Eyebrow, Heading, Lead, Section } from "./primitives";
import { StackTrajectory } from "./stack-trajectory";
import type { Credential } from "@/content/profile";

export function About() {
  const { about } = profile;

  return (
    <Section id="about" surface="panel">
      <Container>
        <Eyebrow>{about.eyebrow}</Eyebrow>
        <Heading html={about.heading} className="mb-5" />
        <Lead secondary className="mb-12">{about.lead}</Lead>

        <div className="mb-16">
          <StackTrajectory />
        </div>

        <div className="grid gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-20">
          <div className="flex flex-col gap-6">
            {/* the opening paragraph carries the gist; the rest is detail
                a phone reader can do without */}
            {about.body.map((para, i) => (
              <p
                key={i}
                className={cn(
                  "max-w-[62ch] font-serif text-lead leading-essay text-fg/85",
                  i > 0 && "hidden sm:block"
                )}
              >
                {para}
              </p>
            ))}
          </div>

          <aside className="flex flex-col gap-10">
            <CredentialList title="Achievements" items={about.achievements} />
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
      <ul className="flex flex-col gap-6">
        {items.map((c, i) => (
          <li key={i}>
            <p className="text-small text-fg">{c.title}</p>
            {c.href ? (
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-small text-dim transition-colors duration-300 hover:text-fg"
              >
                {c.org}
                <span aria-hidden className="ml-1 text-nano">
                  &#8599;
                </span>
              </a>
            ) : (
              <p className="text-small text-dim">{c.org}</p>
            )}
            {c.window && <p className="eyebrow mt-1.5">{c.window}</p>}
            {c.detail && (
              <p className="mt-2 text-small text-dim/85">{c.detail}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
