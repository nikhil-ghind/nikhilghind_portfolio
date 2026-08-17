import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/content/work";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import {
  Chip,
  Container,
  Crosshairs,
  Eyebrow,
  MetaBlock,
  Section,
} from "@/components/site/primitives";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  return { title: c.title, description: c.hook };
}

export default function CaseStudyPage({ params }: Params) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();

  return (
    <>
      <Nav />
      <main id="main">
        {/* header */}
        <Section divider={false} className="pb-0 pt-20">
          <Container>
            <Link
              href="/#work"
              className="mb-12 inline-flex items-center gap-2 font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 hover:text-fg"
            >
              <span aria-hidden>&#8592;</span> All work
            </Link>

            <Eyebrow>{c.meta.org}</Eyebrow>
            <h1 className="mb-5 max-w-[22ch] text-hero font-medium tracking-tight text-fg">
              {c.title}
            </h1>
            <p className="mb-14 max-w-[56ch] text-lead text-dim">{c.hook}</p>

            <dl className="grid grid-cols-2 gap-8 border-y border-line/10 py-8 md:grid-cols-4">
              <MetaBlock label="Role" value={c.meta.role} />
              <MetaBlock label="When" value={c.meta.window} />
              <MetaBlock label="Outcome" value={c.meta.outcome} accent />
              <div>
                <p className="eyebrow mb-2">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {c.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </dl>
          </Container>
        </Section>

        {c.image && (
          <Section divider={false} className="py-14">
            <Container>
              <div className="structural-border group overflow-hidden">
                <Crosshairs />
                <Image
                  src={c.image}
                  alt={`${c.title} interface`}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  priority
                />
              </div>
            </Container>
          </Section>
        )}

        {/* beats */}
        <Section surface="panel" className="py-16">
          <Container>
            <dl className="grid gap-8 sm:grid-cols-3">
              {c.beats.map((b) => (
                <div key={b.term} className="border-t border-line/10 pt-5">
                  <dt className="eyebrow mb-3">{b.term}</dt>
                  <dd className="text-small text-dim">{b.detail}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>

        {/* long form */}
        <Section>
          <Container narrow>
            <Prose eyebrow="CONTEXT" paragraphs={c.detail.context} />

            {c.detail.contributions.length > 0 && (
              <div className="mt-16">
                <Eyebrow>WHAT I DID</Eyebrow>
                <ul className="flex flex-col gap-3">
                  {c.detail.contributions.map((item, i) => (
                    <li key={i} className="flex gap-3 text-body text-fg/85">
                      <span
                        className="mt-[0.75em] h-px w-3 shrink-0 bg-dim"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-16">
              <Prose eyebrow="RESULT" paragraphs={c.detail.results} />
            </div>

            {c.links && c.links.length > 0 && (
              <ul className="mt-16 flex flex-wrap gap-8 border-t border-line/10 pt-8">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 hover:text-accent"
                    >
                      {l.label} <span aria-hidden>&#8599;</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}

function Prose({
  eyebrow,
  paragraphs,
}: {
  eyebrow: string;
  paragraphs: string[];
}) {
  if (!paragraphs.length) return null;
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="flex flex-col gap-6">
        {paragraphs.map((p, i) => (
          <p key={i} className="font-serif text-lead leading-essay text-fg/85">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
