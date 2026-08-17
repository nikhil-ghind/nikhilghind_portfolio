import Link from "next/link";
import Image from "next/image";
import { caseStudies } from "@/content/work";
import { Chip, Container, Eyebrow, MetaBlock, Section } from "./primitives";

export function Work() {
  if (!caseStudies.length) return null;

  return (
    <Section id="work">
      <Container>
        <Eyebrow>WORK</Eyebrow>
        <h2 className="mb-16 text-h1 font-semibold tracking-snug text-ink">
          Selected work
        </h2>

        <div className="flex flex-col">
          {caseStudies.map((c) => (
            <article
              key={c.slug}
              className="grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)] md:gap-14"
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
                <h3 className="mb-2.5 text-h3 font-semibold tracking-snug text-ink">
                  {c.title}
                </h3>
                <p className="mb-8 max-w-[54ch] text-lead text-ink-70">{c.hook}</p>

                {c.image ? (
                  <div className="mb-8 overflow-hidden rounded-card border border-line bg-surface-paper shadow-card">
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
                    <div key={b.term} className="border-t border-line pt-4">
                      <dt className="mb-2 font-mono text-nano uppercase tracking-code text-accent">
                        {b.term}
                      </dt>
                      <dd className="text-small text-ink-70">{b.detail}</dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href={`/work/${c.slug}`}
                  className="group inline-flex items-center gap-2 border-b border-accent-line pb-0.5 text-small font-semibold text-ink transition-colors duration-fast ease-standard hover:border-accent hover:text-accent"
                >
                  Read the case study
                  <span
                    aria-hidden
                    className="transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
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
 * Placeholder stand-in for a case-study screenshot, styled as the theme's
 * "artifact" surface (chrome bar + inset well). Disappears as soon as a real
 * image is set on the case study.
 */
function ArtifactFrame({ slug }: { slug: string }) {
  return (
    <div className="mb-8 overflow-hidden rounded-card border border-line bg-surface-paper shadow-artifact">
      <div className="flex items-center gap-2 border-b border-line bg-surface-elevated-2 px-4 py-2.5">
        <span className="h-2 w-2 rounded-pill bg-ink-subtle" aria-hidden />
        <span className="font-mono text-nano tracking-code text-ink-50">
          {slug}.png
        </span>
        <span className="ml-auto font-mono text-nano uppercase tracking-code text-ink-40">
          no asset
        </span>
      </div>
      <div className="flex h-48 items-center justify-center bg-surface-inset">
        <p className="font-mono text-nano uppercase tracking-code text-ink-40">
          add a screenshot via <span className="text-ink-60">image:</span> in content/work.ts
        </p>
      </div>
    </div>
  );
}
