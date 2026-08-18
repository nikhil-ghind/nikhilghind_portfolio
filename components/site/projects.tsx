"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { githubUrl, projectGroups } from "@/content/projects";
import type { Project } from "@/content/projects";
import { ButtonLink, Container, Eyebrow, Section } from "./primitives";
import { MOBILE_HIDDEN, ShowMore } from "./show-more";

/**
 * Cards shown per group on a phone before the reader asks for more. One keeps
 * each domain represented while cutting the section from 17 cards to 5.
 */
const MOBILE_PER_GROUP = 1;

/**
 * Repo catalogue, grouped by domain. Every card links to its source. The four
 * projects with full write-ups appear in Selected work instead, not here.
 */
export function Projects() {
  const [expanded, setExpanded] = useState(false);
  if (!projectGroups.length) return null;

  const hidden = projectGroups.reduce(
    (n, g) => n + Math.max(0, g.items.length - MOBILE_PER_GROUP),
    0
  );

  return (
    <Section id="projects" surface="panel">
      <Container>
        <Eyebrow>SYS // OPEN SOURCE</Eyebrow>
        <h2 className="mb-4 text-h1 font-medium tracking-snugger text-fg">
          Open source
        </h2>
        <p className="mb-14 max-w-[58ch] text-lead text-dim">
          Selected repositories from{" "}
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
                <p className="mt-2 hidden text-small text-dim sm:block">
                  {group.note}
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((p, i) => (
                  <ProjectCard
                    key={p.repo}
                    project={p}
                    className={
                      !expanded && i >= MOBILE_PER_GROUP
                        ? MOBILE_HIDDEN
                        : undefined
                    }
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ShowMore
          expanded={expanded}
          onToggle={() => setExpanded((e) => !e)}
          hiddenCount={hidden}
          noun="repositories"
        />

        <div className="mt-16 flex flex-wrap gap-3">
          <ButtonLink href={githubUrl} variant="ghost">
            All repositories on GitHub
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

function ProjectCard({
  project: p,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <li
      className={cn(
        "structural-border group flex cursor-pointer flex-col p-5",
        "transition-colors duration-300 hover:bg-line/[0.025]",
        className
      )}
    >
      <div className="mb-3 flex items-baseline justify-between gap-3">
        {/* after: stretches this link across the card, so the whole box opens
            the repository. There is only one destination here, so nothing has
            to be raised above it. */}
        <a
          href={p.repo}
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-small text-fg transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
        >
          {p.name}
          <span
            aria-hidden
            className="ml-1.5 text-nano text-dim transition-colors duration-300 group-hover:text-accent"
          >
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

    </li>
  );
}
