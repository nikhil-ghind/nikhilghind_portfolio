"use client";

import { useState } from "react";
import { profile } from "@/content/profile";
import { Container, Crosshairs, Eyebrow, Section } from "./primitives";

/**
 * Contact.
 *
 * Framed panel with a labelled border, following the reference: the ask on the
 * left, a terminal readout on the right. The terminal used to sit in the
 * footer, where it was decoration; beside the email it reads as the system
 * reporting itself ready, which is the joke actually landing.
 */
export function Contact() {
  const { contact, footer } = profile;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked (insecure context or denied) — the mailto still works
    }
  };

  return (
    <Section id="contact">
      <Container>
        <div className="structural-border relative bg-surface/30 p-8 backdrop-blur-sm sm:p-12 md:p-16">
          <Crosshairs />
          <span className="tech-label -top-2 left-8">sys: open_to_work</span>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16">
            {/* the ask */}
            <div>
              <Eyebrow>{contact.eyebrow}</Eyebrow>
              <h2 className="mb-4 text-h1 font-medium tracking-snugger text-fg">
                Let&apos;s talk.
              </h2>
              <p className="mb-8 max-w-[46ch] text-body text-dim">
                {contact.lead}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-11 items-center gap-2.5 bg-accent px-5 font-mono text-nano uppercase tracking-code text-base transition-colors duration-300 hover:bg-accent/85"
                >
                  {contact.email}
                </a>

                <button
                  type="button"
                  onClick={copy}
                  aria-label={`Copy ${contact.email} to clipboard`}
                  className="inline-flex h-11 items-center gap-2 border border-line/20 px-4 font-mono text-nano uppercase tracking-code text-dim transition-colors duration-300 hover:border-line/40 hover:text-fg"
                >
                  {copied ? "Copied" : "Copy"}
                  <CopyIcon />
                </button>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line/10 pt-6">
                {contact.socials.map((s) => (
                  <li key={s.label}>
                    <p className="eyebrow mb-1.5">{s.label}</p>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer noopener"
                      className="text-small text-fg transition-colors duration-300 hover:text-accent"
                    >
                      {s.handle ?? s.href}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* the readout */}
            {footer.terminal.show && (
              <div className="border border-line/15 bg-base/60 p-5 font-mono text-micro">
                <div className="mb-4 flex items-baseline justify-between border-b border-line/10 pb-3">
                  <span className="tracking-code text-fg">TERMINAL.EXE</span>
                  <span className="tracking-code text-dim">V2.0</span>
                </div>

                <div className="flex flex-col gap-2 text-dim">
                  <p>
                    <Prompt />
                    System diagnostics&#8230;{" "}
                    <span style={{ color: "var(--dg-commit)" }}>OK</span>
                  </p>
                  <p>
                    <Prompt />
                    Loading profile&#8230;{" "}
                    <span style={{ color: "var(--dg-commit)" }}>100%</span>
                  </p>
                  {footer.terminal.lines.map((line, i) => (
                    <p key={i} className={i === 0 ? "text-fg" : undefined}>
                      <Prompt />
                      {line}
                    </p>
                  ))}
                  <p>
                    <Prompt />
                    Awaiting handshake
                    <span className="ml-0.5 inline-block h-[1.05em] w-[7px] animate-pulse bg-accent align-[-0.15em]" />
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Prompt() {
  return (
    <span className="text-dim/50" aria-hidden>
      &gt;{" "}
    </span>
  );
}

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="9" y="9" width="13" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
