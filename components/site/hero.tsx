import Image from "next/image";
import { profile } from "@/content/profile";
import { ButtonLink, Container, Crosshairs, Rich } from "./primitives";
import { HeroGlyph } from "./hero-glyph";

export function Hero() {
  const { hero, name, role, photo } = profile;

  return (
    <section className="relative pb-section pt-20 md:pt-28">
      {/* framed panel with corner marks and a pinned label, as on the source */}
      <div className="relative">
        <Crosshairs />
        <span className="tech-label -top-2 left-10">
          BACKEND × DISTRIBUTED SYSTEMS
        </span>

        {/* vertical hairline at the quarter mark */}
        <div
          className="absolute bottom-0 left-1/4 top-0 -z-10 hidden w-px bg-line/10 md:block"
          aria-hidden
        />

        <HeroGlyph />

        <Container className="relative py-14">
          <p className="eyebrow mb-8">{hero.kicker}</p>

          <Rich
            as="h1"
            html={hero.title}
            className="mb-8 max-w-[22ch] font-sans text-hero font-medium tracking-tight text-fg [&_em]:not-italic [&_em]:font-normal [&_em]:text-accent"
          />

          <p className="mb-12 max-w-[56ch] text-lead text-dim">{hero.sub}</p>

          <div className="mb-12 flex flex-wrap items-center gap-3">
            {hero.actions.map((a) => (
              <ButtonLink key={a.href} href={a.href} variant={a.variant}>
                {a.label}
              </ButtonLink>
            ))}
          </div>

          {/* byline sits below the claim */}
          <div className="flex flex-wrap items-center gap-4 border-t border-line/10 pt-6">
            {photo && (
              <Image
                src={photo}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 border border-line/15 object-cover grayscale"
                priority
              />
            )}
            <p className="eyebrow">
              {name} · {role}
            </p>
            {hero.availability.show && (
              <p className="ml-auto flex items-center gap-2 font-mono text-nano uppercase tracking-code text-dim">
                <span
                  className="flex h-2 w-2 items-center justify-center rounded-pill border border-accent/50"
                  aria-hidden
                >
                  <span className="h-1 w-1 animate-pulse rounded-pill bg-accent" />
                </span>
                {hero.availability.label}
              </p>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
