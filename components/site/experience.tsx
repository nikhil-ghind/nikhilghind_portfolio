import { profile } from "@/content/profile";
import type { Role } from "@/content/profile";
import { Chip, Container, Eyebrow, Heading, Rich, Section } from "./primitives";

/**
 * Role timeline. Bullets support **bold** so the résumé's emphasised metrics
 * survive into the page — converted to <strong> at render time.
 */
export function Experience() {
  const { experience } = profile;
  if (!experience.roles.length) return null;

  return (
    <Section id="experience">
      <Container>
        <Eyebrow>{experience.eyebrow}</Eyebrow>
        <Heading html={experience.heading} className="mb-16" />

        <div className="flex flex-col">
          {experience.roles.map((role) => (
            <RoleBlock key={role.company} role={role} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function RoleBlock({ role }: { role: Role }) {
  return (
    <article className="grid gap-6 border-t border-line/10 py-12 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-14">
      {/* company column */}
      <div>
        {role.href ? (
          <a
            href={role.href}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-baseline gap-1.5 text-h3 font-medium tracking-snug text-fg transition-colors duration-300 hover:text-accent"
          >
            {role.company}
            <span
              aria-hidden
              className="text-nano text-dim transition-colors duration-300 group-hover:text-accent"
            >
              &#8599;
            </span>
          </a>
        ) : (
          <h3 className="text-h3 font-medium tracking-snug text-fg">
            {role.company}
          </h3>
        )}

        {role.location && <p className="eyebrow mt-2">{role.location}</p>}

        {role.stack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {role.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        )}
      </div>

      {/* positions column */}
      <div className="flex flex-col gap-10">
        {role.positions.map((pos) => (
          <div key={pos.title}>
            <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h4 className="text-body font-medium text-fg">{pos.title}</h4>
              <span className="eyebrow flex items-center gap-2">
                {pos.current && (
                  <span
                    className="h-1.5 w-1.5 rounded-pill bg-accent"
                    aria-hidden
                  />
                )}
                {pos.incoming && (
                  <span
                    className="h-1.5 w-1.5 rounded-pill border border-dashed border-dim"
                    aria-hidden
                  />
                )}
                {pos.window}
              </span>
            </div>

            {/* An upcoming role has no results yet — label the bullets as the
                scope of the work so they can't read as delivered outcomes. */}
            {pos.incoming && <p className="eyebrow mb-3">Role scope</p>}

            <ul className="flex flex-col gap-3">
              {pos.bullets.map((b, i) => (
                <li key={i} className="flex gap-3">
                  <span
                    className="mt-[0.7em] h-px w-3 shrink-0 bg-dim"
                    aria-hidden
                  />
                  <Rich
                    as="p"
                    html={markdownBold(b)}
                    className="text-small text-dim [&_strong]:font-medium [&_strong]:text-fg"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

/**
 * Converts **text** to <strong>. Content is authored by us in content/, never
 * user-supplied, so this is safe to render as HTML.
 */
function markdownBold(s: string): string {
  return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
