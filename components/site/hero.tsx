import Image from "next/image";
import { profile } from "@/content/profile";
import { ButtonLink, Container, Crosshairs, Rich } from "./primitives";
import { HeroGlyph } from "./hero-glyph";
import { SocialLinksLabelled } from "./social-links";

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

        <Container className="relative py-14">
          {/* copy left, diagram right — the glyph gets its own column so it
              sits beside the text rather than behind it */}
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <p className="eyebrow mb-8">{hero.kicker}</p>

              <Rich
                as="h1"
                html={hero.title}
                className="mb-8 max-w-[22ch] font-sans text-hero font-medium tracking-tight text-fg [&_em]:not-italic [&_em]:font-normal [&_em]:text-accent"
              />

              <p className="mb-12 max-w-[56ch] text-lead text-dim">{hero.sub}</p>

              <div className="flex flex-wrap items-center gap-3">
                {hero.actions.map((a) => (
                  <ButtonLink key={a.href} href={a.href} variant={a.variant}>
                    {a.label}
                  </ButtonLink>
                ))}
                <SocialLinksLabelled className="flex flex-wrap items-center gap-3" />
              </div>
            </div>

            <HeroGlyph />
          </div>

          {/* byline spans the full width, below both columns */}
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line/10 pt-6">
            {photo && (
              <Image
                src={photo}
                alt=""
                width={651}
                height={791}
                sizes="44px"
                quality={90}
                /* object-top keeps the face in frame when cropped square */
                className="h-11 w-11 border border-line/15 object-cover object-top grayscale contrast-[1.08] transition-all duration-500 hover:grayscale-0"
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
