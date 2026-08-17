import { profile } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";

/**
 * Philosophy block on the elevated white "paper" surface — the theme uses this
 * to signal authored judgment rather than marketing copy.
 */
export function Notes() {
  const { notes } = profile;
  if (!notes.items.length) return null;

  return (
    <Section id="notes" surface="paper">
      <Container>
        <Eyebrow>{notes.eyebrow}</Eyebrow>
        <Heading html={notes.heading} className="mb-14" />

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {notes.items.map((note, i) => (
            <article key={i}>
              <p className="mb-3 font-mono text-nano tracking-code text-ink-50">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-3 text-h3 font-semibold tracking-snug text-ink">
                {note.title}
              </h3>
              <p className="max-w-[46ch] font-serif text-body leading-essay text-ink-70">
                {note.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
