"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";
import { Container } from "./primitives";
import { ThemeToggle } from "./theme-toggle";
import { SocialLinks } from "./social-links";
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
        "sticky top-0 z-nav border-b py-3.5",
        "bg-base/80 backdrop-blur-md",
        "transition-colors duration-theme",
        scrolled ? "border-line/10" : "border-transparent"
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <Link
          href="/"
          className="font-mono text-micro uppercase tracking-code text-fg"
        >
          {profile.name}
          <span className="mx-2 hidden text-dim sm:inline" aria-hidden>
            /
          </span>
          <span className="hidden text-dim sm:inline">{profile.role}</span>
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Sections" className="hidden items-center gap-6 md:flex">
            {profile.nav.map((item) => {
              const isActive = active && item.href === `#${active}`;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "font-mono text-nano uppercase tracking-code transition-colors duration-300",
                    isActive ? "text-accent" : "text-dim hover:text-fg"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={profile.resumeHref}
              className="font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 hover:text-fg"
            >
              Résumé
            </a>
          </nav>
          <SocialLinks className="flex items-center gap-2" />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
