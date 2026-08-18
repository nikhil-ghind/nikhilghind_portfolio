
const GITHUB = "https://github.com/nikhil-ghind";
const LINKEDIN = "https://www.linkedin.com/in/nikhil-ghind";

/**
 * Icon-only variant. Used in the nav, where space is tight and the icons sit
 * beside the theme toggle.
 */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      <a
        href={GITHUB}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="GitHub profile"
        className="flex h-8 w-8 items-center justify-center border border-line/12 text-dim transition-colors duration-300 hover:border-line/30 hover:text-fg"
      >
        <GitHubIcon />
      </a>
      <a
        href={LINKEDIN}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="LinkedIn profile"
        className="flex h-8 w-8 items-center justify-center border border-line/12 text-dim transition-colors duration-300 hover:border-line/30 hover:text-fg"
      >
        <LinkedInIcon />
      </a>
    </div>
  );
}

/**
 * Labelled variant for the hero, where the links need to read as links rather
 * than decoration. Same destinations, with visible text.
 */
export function SocialLinksLabelled({ className }: { className?: string }) {
  const items = [
    { label: "GitHub", href: GITHUB, icon: <GitHubIcon /> },
    { label: "LinkedIn", href: LINKEDIN, icon: <LinkedInIcon /> },
  ];

  return (
    <div className={className}>
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex h-10 items-center gap-2.5 border border-line/15 px-5 font-mono text-nano uppercase tracking-code text-fg transition-colors duration-300 hover:border-line/35 hover:bg-line/[0.03]"
        >
          <span className="text-dim transition-colors duration-300 group-hover:text-fg">
            {s.icon}
          </span>
          {s.label}
          <span aria-hidden className="text-dim">
            &#8599;
          </span>
        </a>
      ))}
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
