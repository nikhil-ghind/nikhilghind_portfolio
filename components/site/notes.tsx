import { profile } from "@/content/profile";
import { Container, Eyebrow, Heading, Section } from "./primitives";

/**
 * Philosophy block. On the source site this is the essay surface — serif body
 * copy, wide leading, numbered like notebook entries.
 */
export function Notes() {
  const { notes } = profile;
  if (!notes.items.length) return null;

  return (
    <Section id="notes" surface="panel">
      <Container>
        <Eyebrow>{notes.eyebrow}</Eyebrow>
        <Heading html={notes.heading} className="mb-14" />

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {notes.items.map((note, i) => (
            <article key={i} className="border-t border-line/10 pt-6">
              <p className="eyebrow mb-4">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-4 text-h3 font-medium tracking-snug text-fg">
                {note.title}
              </h3>
              <p className="max-w-[46ch] font-serif text-body leading-essay text-dim">
                {note.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
