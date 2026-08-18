import Link from "next/link";
import { selectedWork } from "@/content/work";
import type { WorkItem } from "@/content/work";
import { Container, Crosshairs, Eyebrow, Section } from "./primitives";
import { SCHEMATICS } from "./work-schematic";

/**
 * Selected work.
 *
 * Each project is its own framed box with its own corner marks, separated by a
 * gap — measured off the reference, where the cards sit 367px wide with 25px
 * between them rather than sharing one continuous band.
 *
 * Each carries a line schematic rather than a screenshot, which is the honest
 * choice for systems projects: a storage engine has no interface to
 * photograph, but it does have a shape.
 *
 * The whole card is clickable. Because it holds two destinations — the
 * write-up and the repository — it cannot simply be wrapped in an anchor
 * without nesting one inside the other. Instead the primary link stretches a
 * pseudo-element across the card, and the repository link is raised above it.
 * Only the two real links take focus, so the keyboard order stays honest.
 *
 * The detail — the constraint, the move, the result — lives on the project
 * page. The card's job is only to make you want to open it.
 */
export function Work() {
  if (!selectedWork.length) return null;

  return (
    <Section id="work">
      <Container>
        <Eyebrow>SELECTED WORK</Eyebrow>

        {/* heading with a rule running out to the right, as on the reference */}
        <div className="mb-8 flex items-baseline gap-6">
          <h2 className="shrink-0 text-h1 font-medium tracking-snugger text-fg">
            Four systems, built to hold.
          </h2>
          <span className="h-px flex-1 bg-line/12" aria-hidden />
        </div>

        <p className="mb-14 max-w-[62ch] text-small text-dim sm:text-body">
          Each one taken from the constraint that shaped it through to what it
          bought. Every project opens a page with an interactive walkthrough of
          how it actually works.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {selectedWork.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function WorkCard({ item }: { item: WorkItem }) {
  const Schematic = SCHEMATICS[item.slug];

  return (
    <article className="structural-border group/card relative flex cursor-pointer flex-col p-6 transition-colors duration-300 hover:bg-line/[0.025]">
      <Crosshairs />
      {Schematic && (
        <div className="mb-5 transition-opacity duration-500 group-hover/card:opacity-80">
          <Schematic />
        </div>
      )}

      <div className="mb-3 flex items-baseline justify-between gap-3">
        <span className="eyebrow truncate">{item.domain}</span>
        <span className="eyebrow shrink-0">{item.meta.window}</span>
      </div>

      <h3 className="mb-2.5 text-body font-medium leading-snug text-fg">
        {item.title}
      </h3>

      <p className="mb-6 flex-1 text-small text-dim">{item.hook}</p>

      <div className="mt-auto border-t border-line/12 pt-4">
        <div className="flex items-center justify-between gap-3">
          {/* after: stretches this link across the whole card */}
          <Link
            href={`/work/${item.slug}`}
            className="inline-flex items-center gap-2 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover/card:text-accent"
          >
            <span className="status-hint">How this works</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/card:translate-x-0.5"
            >
              &#8594;
            </span>
          </Link>

          <a
            href={item.repo}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${item.title} source on GitHub`}
            /* z-10 keeps this above the stretched link so it stays clickable */
            className="relative z-10 shrink-0 text-dim transition-colors duration-300 hover:text-fg"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
