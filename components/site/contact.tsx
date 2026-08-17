import { profile } from "@/content/profile";
import { ButtonLink, Container, Eyebrow, Heading, Lead, Section } from "./primitives";

export function Contact() {
  const { contact } = profile;

  return (
    <Section id="contact" surface="paper">
      <Container>
        <Eyebrow>{contact.eyebrow}</Eyebrow>
        <Heading html={contact.heading} className="mb-5" />
        <Lead className="mb-10 text-ink-70">{contact.lead}</Lead>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={`mailto:${contact.email}`} variant="primary">
            {contact.email}
          </ButtonLink>
          <ButtonLink href={profile.resumeHref} variant="ghost">
            Résumé
          </ButtonLink>
        </div>

        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
          {contact.socials.map((s) => (
            <li key={s.label}>
              <p className="mb-1 font-mono text-nano uppercase tracking-code text-ink-50">
                {s.label}
              </p>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-small text-ink transition-colors duration-fast ease-standard hover:text-accent"
              >
                {s.handle ?? s.href}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
