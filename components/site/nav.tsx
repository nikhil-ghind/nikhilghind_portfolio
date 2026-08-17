"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";
import { Container } from "./primitives";
import { useActiveSection } from "@/hooks/use-active-section";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = profile.nav
    .filter((n) => n.href.startsWith("#"))
    .map((n) => n.href.slice(1));
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-nav border-b py-3",
        "bg-[rgba(246,241,231,0.82)] backdrop-blur-[14px] backdrop-saturate-[120%]",
        "transition-colors duration-fast ease-standard",
        scrolled ? "border-line" : "border-transparent"
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-display text-[15px] font-semibold tracking-snug text-ink"
        >
          {profile.name}
          <span className="mx-2 text-ink-subtle" aria-hidden>
            /
          </span>
          <span className="font-normal text-ink-60">{profile.role}</span>
        </Link>

        <nav aria-label="Sections" className="hidden items-center gap-7 md:flex">
          {profile.nav.map((item) => {
            const isActive = active && item.href === `#${active}`;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "text-small tracking-snug transition-colors duration-fast ease-standard",
                  isActive ? "text-accent" : "text-ink-85 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={profile.resumeHref}
            className="text-small tracking-snug text-ink-85 transition-colors duration-fast ease-standard hover:text-ink"
          >
            Résumé
          </a>
        </nav>
      </Container>
    </header>
  );
}
