import { profile } from "@/content/profile";
import { Container, Eyebrow, Section } from "./primitives";

/**
 * Education as its own section rather than a sidebar list. Mirrors the
 * Experience row treatment — institution on the left, credential detail on the
 * right — so the two timelines read as one continuous record.
 */
export function Education() {
  const { education } = profile;
  if (!education.items.length) return null;

  return (
    <Section id="education">
      <Container>
        <Eyebrow>{education.eyebrow}</Eyebrow>
        <h2 className="mb-16 text-h1 font-medium tracking-snugger text-fg">
          {education.heading}
        </h2>

        <div className="flex flex-col">
          {education.items.map((item) => (
            <article
              key={item.title}
              className="grid gap-6 border-t border-line/10 py-10 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-14"
            >
              <div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-baseline gap-1.5 text-h3 font-medium tracking-snug text-fg transition-colors duration-300 hover:text-accent"
                  >
                    {item.org}
                    <span
                      aria-hidden
                      className="text-nano text-dim transition-colors duration-300 group-hover:text-accent"
                    >
                      &#8599;
                    </span>
                  </a>
                ) : (
                  <h3 className="text-h3 font-medium tracking-snug text-fg">
                    {item.org}
                  </h3>
                )}
                {item.location && <p className="eyebrow mt-2">{item.location}</p>}
              </div>

              <div>
                <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h4 className="text-body font-medium text-fg">{item.title}</h4>
                  {item.window && (
                    <span className="eyebrow flex items-center gap-2">
                      {item.current && (
                        <span
                          className="h-1.5 w-1.5 rounded-pill bg-accent"
                          aria-hidden
                        />
                      )}
                      {item.window}
                    </span>
                  )}
                </div>

                {item.gpa && (
                  <p className="mb-4 font-mono text-small text-fg">{item.gpa}</p>
                )}

                {item.coursework.length > 0 && (
                  <div>
                    <p className="eyebrow mb-2.5">Coursework</p>
                    <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                      {item.coursework.map((c) => (
                        <li key={c} className="text-small text-dim">
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
