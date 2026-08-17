import Image from "next/image";
import { profile } from "@/content/profile";
import { ButtonLink, Container, Rich } from "./primitives";

export function Hero() {
  const { hero, name, role, photo } = profile;

  return (
    <section className="relative pb-section pt-20 md:pt-28">
      <Container>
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

        {/* byline sits below the fold of the claim, as on the source site */}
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
                className="h-1.5 w-1.5 rounded-pill bg-accent"
                aria-hidden
              />
              {hero.availability.label}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
