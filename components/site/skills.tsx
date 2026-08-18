import { profile } from "@/content/profile";
import { Chip, Container, Eyebrow, Heading, Lead, Section } from "./primitives";

/** Toolkit, grouped by category from the résumé's Skills block. */
export function Skills() {
  const { skills } = profile;
  if (!skills.groups.length) return null;

  return (
    <Section id="skills">
      <Container>
        <Eyebrow>{skills.eyebrow}</Eyebrow>
        <Heading html={skills.heading} className="mb-5" />
        <Lead secondary className="mb-14">{skills.lead}</Lead>

        <dl className="grid gap-10 md:grid-cols-2">
          {skills.groups.map((g) => (
            <div key={g.label} className="border-t border-line/10 pt-5">
              <dt className="eyebrow mb-4">{g.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
