import { profile } from "@/content/profile";
import type { ProfessionalProject } from "@/content/profile";
import { Chip, Container, Crosshairs, Eyebrow, Heading, Lead, Section } from "./primitives";

/**
 * Work shipped on the job, as discrete projects rather than bullets hanging
 * off a role. Each carries its own outcome, which is what lets a reader weigh
 * these against the open-source projects further down.
 */
export function ProfessionalProjects() {
  const { professionalProjects: pp } = profile;
  if (!pp.items.length) return null;

  return (
    <Section id="professional" surface="panel">
      <Container>
        <Eyebrow>{pp.eyebrow}</Eyebrow>
        <Heading html={pp.heading} className="mb-5" />
        <Lead className="mb-14">{pp.lead}</Lead>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pp.items.map((item) => (
            <ProjectCard key={item.title} item={item} />
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function ProjectCard({ item }: { item: ProfessionalProject }) {
  return (
    <li className="structural-border group/card flex flex-col p-5">
      <Crosshairs />

      <div className="mb-4 flex items-baseline justify-between gap-3">
        <span className="eyebrow text-fg">{item.org}</span>
        <span className="eyebrow shrink-0">{item.window}</span>
      </div>

      <h3 className="mb-3 text-body font-medium text-fg">{item.title}</h3>

      {/* the outcome is the reason the project is here, so it leads */}
      <p
        className="mb-4 border-l pl-3 font-mono text-small transition-colors duration-300"
        style={{
          borderColor: "var(--dg-commit)",
          color: "var(--dg-commit)",
        }}
      >
        {item.outcome}
      </p>

      <p className="mb-5 flex-1 text-small text-dim">{item.detail}</p>

      <div className="flex flex-wrap gap-1.5">
        {item.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
    </li>
  );
}
