import Image from "next/image";
import { profile } from "@/content/profile";
import { ButtonLink, Container, Rich } from "./primitives";

export function Hero() {
  const { hero, name, role, photo } = profile;

  return (
    <section className="relative pb-section pt-16 md:pt-24">
      <Container>
        <p className="mb-6 font-mono text-micro uppercase tracking-code text-ink-60">
          {hero.kicker}
        </p>

        <div className="mb-6 flex items-center gap-3">
          {photo && (
            <Image
              src={photo}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-pill border border-line object-cover"
              priority
            />
          )}
          <p className="font-mono text-nano uppercase tracking-code text-ink-50">
            {name} · {role}
          </p>
        </div>

        <Rich
          as="h1"
          html={hero.title}
          className="mb-8 max-w-[26ch] font-sans text-hero font-medium tracking-[-0.015em] text-ink [&_em]:not-italic [&_em]:font-normal [&_em]:text-accent"
        />

        <p className="mb-10 max-w-[58ch] text-lead text-ink-70">{hero.sub}</p>

        <div className="flex flex-wrap items-center gap-3">
          {hero.actions.map((a) => (
            <ButtonLink key={a.href} href={a.href} variant={a.variant}>
              {a.label}
            </ButtonLink>
          ))}
        </div>

        {hero.availability.show && (
          <p className="mt-8 inline-flex items-center gap-2.5 rounded-pill border border-accent-line bg-accent-soft px-3.5 py-1.5 font-mono text-nano uppercase tracking-code text-accent">
            <span className="h-1.5 w-1.5 rounded-pill bg-accent" aria-hidden />
            {hero.availability.label}
          </p>
        )}
      </Container>
    </section>
  );
}
