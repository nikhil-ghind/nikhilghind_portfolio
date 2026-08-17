import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "@/content/work";
import {
  Chip,
  Container,
  Crosshairs,
  Eyebrow,
  MetaBlock,
  Section,
} from "./primitives";

export function Work() {
  if (!caseStudies.length) return null;

  return (
    <Section id="work">
      <Container>
        <Eyebrow>WORK</Eyebrow>
        <h2 className="mb-16 text-h1 font-medium tracking-snugger text-fg">
          Selected work
        </h2>

        <div className="flex flex-col">
          {caseStudies.map((c) => (
            <article
              key={c.slug}
              className="grid gap-8 border-t border-line/10 py-14 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,180px)_minmax(0,1fr)] md:gap-14"
            >
              {/* meta column */}
              <div className="flex flex-col gap-5">
                <MetaBlock label="Org" value={c.meta.org} />
                <MetaBlock label="Role" value={c.meta.role} />
                <MetaBlock label="When" value={c.meta.window} />
                <MetaBlock label="Outcome" value={c.meta.outcome} accent />
                {c.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {c.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                )}
              </div>

              {/* content column */}
              <div>
                <h3 className="mb-3 text-h3 font-medium tracking-snug text-fg">
                  {c.title}
                </h3>
                <p className="mb-8 max-w-[54ch] text-lead text-dim">{c.hook}</p>

                {c.image ? (
                  <div className="structural-border group mb-8 overflow-hidden">
                    <Crosshairs />
                    <Image
                      src={c.image}
                      alt={`${c.title} interface`}
                      width={1200}
                      height={720}
                      className="h-auto w-full"
                    />
                  </div>
                ) : (
                  <ArtifactFrame slug={c.slug} />
                )}

                <dl className="mb-8 grid gap-6 sm:grid-cols-3">
                  {c.beats.map((b) => (
                    <div key={b.term} className="border-t border-line/10 pt-4">
                      <dt className="eyebrow mb-2.5">{b.term}</dt>
                      <dd className="text-small text-dim">{b.detail}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={`/work/${c.slug}`}
                  className="group inline-flex items-center gap-2 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 hover:text-accent"
                >
                  <span className="status-hint">Read the case study</span>
                  <span
                    aria-hidden
                    className="transition-transform duration-300 ease-standard group-hover:translate-x-0.5"
                  >
                    &#8594;
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/**
 * Stand-in for a case-study screenshot, styled as a framed technical panel.
 * Disappears as soon as a real image is set on the case study.
 */
function ArtifactFrame({ slug }: { slug: string }) {
  return (
    <div className="structural-border group mb-8">
      <Crosshairs />
      <span className="tech-label -top-2 left-4">{slug}.png</span>
      <div className="flex h-52 items-center justify-center">
        <p className="font-mono text-nano uppercase tracking-code text-dim">
          add a screenshot via <span className="text-fg">image:</span> in
          content/work.ts
        </p>
      </div>
    </div>
  );
}
