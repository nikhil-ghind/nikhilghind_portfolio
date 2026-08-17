import { profile } from "@/content/profile";
import {
  ButtonLink,
  Container,
  Eyebrow,
  Heading,
  Lead,
  Section,
} from "./primitives";

export function Contact() {
  const { contact } = profile;

  return (
    <Section id="contact">
      <Container>
        <Eyebrow>{contact.eyebrow}</Eyebrow>
        <Heading html={contact.heading} className="mb-5" />
        <Lead className="mb-10">{contact.lead}</Lead>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={`mailto:${contact.email}`} variant="primary">
            {contact.email}
          </ButtonLink>
          <ButtonLink href={profile.resumeHref} variant="ghost">
            Résumé
          </ButtonLink>
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-12 gap-y-5 border-t border-line/10 pt-8">
          {contact.socials.map((s) => (
            <li key={s.label}>
              <p className="eyebrow mb-2">{s.label}</p>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-small text-fg transition-colors duration-300 hover:text-accent"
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
