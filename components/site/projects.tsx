import Link from "next/link";
import { allProjects, githubUrl, projectGroups } from "@/content/projects";
import type { Project } from "@/content/projects";
import { ButtonLink, Container, Eyebrow, Section } from "./primitives";

/**
 * The full repo catalogue, grouped by domain. Every card links to its source;
 * flagship entries also link through to their case study.
 */
export function Projects() {
  if (!projectGroups.length) return null;

  return (
    <Section id="projects" surface="panel">
      <Container>
        <Eyebrow>SYS // PROJECTS</Eyebrow>
        <h2 className="mb-4 text-h1 font-medium tracking-snugger text-fg">
          Open source
        </h2>
        <p className="mb-14 max-w-[58ch] text-lead text-dim">
          {allProjects.length} selected repositories from{" "}
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-fg underline decoration-dim underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
          >
            github.com/nikhil-ghind
          </a>
          . Everything here has source attached.
        </p>

        <div className="flex flex-col gap-16">
          {projectGroups.map((group) => (
            <div key={group.label}>
              <div className="mb-6 border-t border-line/10 pt-5">
                <h3 className="text-h3 font-medium tracking-snug text-fg">
                  {group.label}
                </h3>
                <p className="mt-2 text-small text-dim">{group.note}</p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((p) => (
                  <ProjectCard key={p.repo} project={p} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          <ButtonLink href={githubUrl} variant="ghost">
            All 77 repositories on GitHub
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <li className="structural-border group flex flex-col p-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-small text-fg transition-colors duration-300 hover:text-accent"
        >
          {p.name}
          <span aria-hidden className="ml-1.5 text-nano text-dim">
            &#8599;
          </span>
        </a>
        <span className="eyebrow shrink-0">{p.language}</span>
      </div>

      <p className="mb-4 flex-1 text-small text-dim">{p.blurb}</p>

      <div className="flex flex-wrap gap-x-3 gap-y-1.5">
        {p.tags.map((t) => (
          <span key={t} className="eyebrow">
            {t}
          </span>
        ))}
      </div>

      {p.caseStudy && (
        <Link
          href={`/work/${p.caseStudy}`}
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 hover:text-accent"
        >
          <span className="status-hint">Case study</span>
          <span aria-hidden>&#8594;</span>
        </Link>
      )}
    </li>
  );
}
