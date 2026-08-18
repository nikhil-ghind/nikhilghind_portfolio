import Link from "next/link";
import { selectedWork } from "@/content/work";
import type { WorkItem } from "@/content/work";
import { Chip, Container, Eyebrow, Section } from "./primitives";

/**
 * Selected work.
 *
 * These are systems projects — a storage engine, a lock-free queue, a
 * distributed scheduler. They have no interface to screenshot, so the layout
 * is built around the thing they do have: a causal chain. A constraint forces
 * a structural choice, which produces an outcome.
 *
 * That chain is the section's signature device, drawn as a signal path with
 * hairline connectors. It is a genuine sequence — the order carries meaning —
 * which is what earns it the connectors rather than three flat columns.
 */
export function Work() {
  if (!selectedWork.length) return null;

  return (
    <Section id="work">
      <Container>
        <Eyebrow>DAT // WORK</Eyebrow>
        <h2 className="mb-4 text-h1 font-medium tracking-snugger text-fg">
          Selected work
        </h2>
        <p className="mb-16 hidden max-w-[58ch] text-lead text-dim sm:block">
          Four projects, each traced from the constraint that shaped it through
          to what it bought. Every one opens a page with an interactive
          walkthrough of how it actually works.
        </p>

        <ol className="flex flex-col">
          {selectedWork.map((item) => (
            <WorkRow key={item.slug} item={item} />
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function WorkRow({ item }: { item: WorkItem }) {
  return (
    <li className="group/row border-t border-line/10 last:border-b">
      <Link
        href={`/work/${item.slug}`}
        className="block py-10 transition-colors duration-300 hover:bg-line/[0.02] focus-visible:bg-line/[0.02]"
      >
        {/* classification line — what kind of problem, and in what */}
        <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className="eyebrow text-fg">{item.domain}</span>
          <span className="h-px w-8 bg-line/20" aria-hidden />
          <span className="eyebrow">{item.meta.window}</span>
          <span className="ml-auto inline-flex items-center gap-2 border border-line/15 px-2.5 py-1 font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 group-hover/row:border-line/35 group-hover/row:text-fg">
            <span
              className="h-1.5 w-1.5 rounded-pill bg-dg-flight"
              aria-hidden
            />
            Interactive walkthrough
          </span>
        </div>

        <h3 className="mb-3 max-w-[30ch] text-h3 font-medium tracking-snug text-fg">
          {item.title}
        </h3>
        <p className="mb-4 max-w-[62ch] text-body text-dim sm:mb-9">
          {item.hook}
        </p>

        {/* the signal path: constraint -> structure -> outcome */}
        {/* the causal chain is three paragraphs per row; on a phone it is
            the bulk of the scroll, and the project page carries it anyway */}
        <ol className="hidden gap-y-6 sm:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-y-0">
          {item.beats.map((beat, i) => (
            <li key={beat.term} className="contents">
              <div className="md:px-0">
                <p className="eyebrow mb-2.5 flex items-center gap-2">
                  <span
                    className="h-1 w-1 rounded-pill bg-dim transition-colors duration-300 group-hover/row:bg-fg"
                    aria-hidden
                  />
                  {beat.term}
                </p>
                <p className="max-w-[38ch] text-small text-dim">{beat.detail}</p>
              </div>

              {i < item.beats.length - 1 && (
                <div
                  className="hidden items-start pt-[7px] md:flex"
                  aria-hidden
                >
                  <span className="h-px w-6 bg-line/20 lg:w-10" />
                  <span className="-ml-[3px] -mt-[3px] h-[7px] w-[7px] rotate-45 border-r border-t border-line/30" />
                </div>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-9">
          <div className="flex flex-wrap items-center gap-1.5">
            {item.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          <span className="ml-auto inline-flex h-9 items-center gap-2.5 border border-line/20 px-4 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 group-hover/row:border-accent group-hover/row:bg-accent group-hover/row:text-base">
            Open project
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover/row:translate-x-0.5"
            >
              &#8594;
            </span>
          </span>
        </div>
      </Link>
    </li>
  );
}
