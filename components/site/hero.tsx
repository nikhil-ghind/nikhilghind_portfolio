import { profile } from "@/content/profile";
import { ButtonLink, Container, Crosshairs, Rich } from "./primitives";
import { HeroGlyph } from "./hero-glyph";
import { Portrait } from "./portrait";
import { SocialLinksLabelled } from "./social-links";

export function Hero() {
  const { hero, name, role } = profile;

  return (
    <section className="relative pb-section pt-20 md:pt-28">
      <Container>
        {/* the framed panel: hairline box, corner marks, faintly raised */}
        <div className="structural-border relative bg-surface/30 p-8 backdrop-blur-sm sm:p-14 md:p-20">
          <Crosshairs />

          {/* copy left, diagram right — the glyph gets its own column so it
              sits beside the text rather than behind it */}
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div>
              {/* discipline sits above the name; role and location below it */}
              <p className="eyebrow mb-4">{hero.kicker}</p>

              <h1 className="mb-3 text-name font-medium leading-[0.95] tracking-tighter text-fg">
                {name}
              </h1>

              <p className="eyebrow mb-8 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="text-fg">{role}</span>
                <span aria-hidden>·</span>
                <span>{profile.location}</span>
                <span aria-hidden>·</span>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="text-fg transition-colors duration-300 hover:text-accent"
                >
                  {profile.contact.email}
                </a>
              </p>

              <Rich
                as="h2"
                html={hero.title}
                className="mb-8 max-w-[24ch] font-sans text-h1 font-normal tracking-snugger text-fg/90 [&_em]:not-italic [&_em]:font-normal [&_em]:text-accent"
              />

              {/* full thesis on a wide screen, condensed on a phone */}
              <p className="mb-10 max-w-[56ch] text-lead text-dim sm:hidden">
                {hero.subShort}
              </p>
              <p className="mb-12 hidden max-w-[56ch] text-lead text-dim sm:block">
                {hero.sub}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {hero.actions.map((a) => (
                  <ButtonLink key={a.href} href={a.href} variant={a.variant}>
                    {a.label}
                  </ButtonLink>
                ))}
                <SocialLinksLabelled className="flex flex-wrap items-center gap-3" />
              </div>
            </div>

            {/* the portrait sits inside the rotating diagram — one composition */}
            <div className="relative hidden min-h-[560px] items-center justify-center lg:flex">
              <HeroGlyph />
              <Portrait className="relative w-[280px]" sizes="280px" />
            </div>
          </div>

          {/* below lg the portrait column is hidden, so show the plate here */}
          <div className="mt-12 lg:hidden">
            <Portrait className="max-w-[260px]" sizes="260px" />
          </div>

          {/* byline spans the full width, below both columns */}
          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line/10 pt-6">
            {hero.availability.show && (
              <p className="flex items-center gap-2 font-mono text-nano uppercase tracking-code text-dim">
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
        </div>
      </Container>
    </section>
  );
}
