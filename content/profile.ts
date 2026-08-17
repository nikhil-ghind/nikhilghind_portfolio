/**
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for all site copy.
 *
 * Every section on the page reads from this file. To fill the portfolio in,
 * edit only this file (plus content/work.ts for case studies) — the
 * components never hardcode copy.
 *
 * Convention borrowed from the reference theme: wrapping a phrase in
 * <em> renders it in the terracotta accent, e.g.
 *   title: "Backend systems that <em>hold under load</em>."
 * Accent is punctuation — use it once per heading, never more.
 *
 * TODO markers below are placeholders. Replace them once the resume lands.
 * ---------------------------------------------------------------------------
 */

export type NavItem = { label: string; href: string };
export type Metric = { value: string; label: string; note?: string };
export type Note = { title: string; body: string };
export type SkillPhase = {
  phase: string;
  window: string;
  state: "earned" | "investing" | "next";
  items: string[];
};
export type Credential = { title: string; org: string; window?: string };
export type SocialLink = { label: string; href: string; handle?: string };

export const profile = {
  /* ---------------------------------------------------------------- identity */
  name: "Nikhil Ghind",
  /** Short role line, used in nav + metadata. */
  role: "TODO — e.g. Software Engineer",
  /** Domain the site will live on. Drives canonical + OG urls. */
  siteUrl: "https://nikhilghind.com",
  /** Path to the photo in /public, or null to hide the hero avatar. */
  photo: "/nghind_image.jpg",
  /** Résumé served at /resume via the rewrite in next.config.js. */
  resumeHref: "/resume",

  /* -------------------------------------------------------------------- nav */
  nav: [
    { label: "Work", href: "#work" },
    { label: "Method", href: "#method" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],

  /* ------------------------------------------------------------------- hero */
  hero: {
    /** Mono kicker above the headline. Keep it factual and short. */
    kicker: "TODO — e.g. SOFTWARE ENGINEER · BACKEND & DISTRIBUTED SYSTEMS",
    /** The one-line thesis. One <em> phrase maximum. */
    title: "TODO — the one sentence you want remembered, with <em>one accented phrase</em>.",
    /** 2–3 sentences: what you do, for whom, and the shape of the proof. */
    sub: "TODO — a short paragraph that sets up the work below. What kind of problems you take on, in what context, and why the results held.",
    availability: {
      /** Set to false to hide the availability pill entirely. */
      show: true,
      label: "TODO — e.g. Open to senior backend roles",
    },
    actions: [
      { label: "See the work", href: "#work", variant: "primary" as const },
      { label: "Résumé", href: "/resume", variant: "ghost" as const },
    ],
  },

  /* ------------------------------------------------------- trust / logo row */
  /** Orgs, clients, or platforms. Plain text — no logo files needed. */
  trust: {
    label: "TODO — e.g. Shipped for",
    items: ["TODO Org One", "TODO Org Two", "TODO Org Three"],
  },

  /* ------------------------------------------------------------ proof strip */
  /**
   * The theme's strongest device: 3–4 hard numbers under a plain heading.
   * Numbers must be defensible — each one should map to something in the
   * résumé or a case study.
   */
  proof: {
    eyebrow: "PROOF",
    heading: "TODO — e.g. The numbers behind the work",
    metrics: [
      { value: "TODO", label: "TODO — what the number measures" },
      { value: "TODO", label: "TODO — what the number measures" },
      { value: "TODO", label: "TODO — what the number measures" },
      { value: "TODO", label: "TODO — what the number measures" },
    ] as Metric[],
  },

  /* -------------------------------------------------- philosophy / notes */
  /**
   * Two or three short principles. In the reference theme these sit on an
   * elevated white "paper" surface and read as the author's judgment.
   */
  notes: {
    eyebrow: "NOTES",
    heading: "TODO — e.g. How I think about the work",
    items: [
      {
        title: "TODO — principle, stated as a claim",
        body: "TODO — two or three sentences defending it, ideally pointing at something you actually did.",
      },
      {
        title: "TODO — principle, stated as a claim",
        body: "TODO — two or three sentences defending it, ideally pointing at something you actually did.",
      },
    ] as Note[],
  },

  /* ----------------------------------------------------------------- method */
  /**
   * Skill timeline in three states — what's earned, what you're investing in,
   * and what's next. Honest sequencing reads better than a flat skill cloud.
   */
  method: {
    eyebrow: "METHOD",
    heading: "TODO — e.g. What I've earned, and what I'm building next",
    lead: "TODO — one sentence framing the timeline below.",
    phases: [
      {
        phase: "Earned",
        window: "TODO — e.g. 2019–2024",
        state: "earned",
        items: ["TODO skill", "TODO skill", "TODO skill"],
      },
      {
        phase: "Investing",
        window: "TODO — e.g. 2025–now",
        state: "investing",
        items: ["TODO skill", "TODO skill"],
      },
      {
        phase: "Next horizon",
        window: "TODO",
        state: "next",
        items: ["TODO skill", "TODO skill"],
      },
    ] as SkillPhase[],
  },

  /* ------------------------------------------------------------------ about */
  about: {
    eyebrow: "ABOUT",
    heading: "TODO — e.g. Background",
    /** Long-form paragraphs, rendered on the serif essay surface. */
    body: [
      "TODO — paragraph one. Where you work, what you own, the scale you operate at.",
      "TODO — paragraph two. The through-line of your career and what you're aiming at.",
    ],
    education: [
      { title: "TODO — degree", org: "TODO — institution", window: "TODO — years" },
    ] as Credential[],
    certifications: [] as Credential[],
  },

  /* ---------------------------------------------------------------- contact */
  contact: {
    eyebrow: "CONTACT",
    heading: "TODO — e.g. Let's talk",
    lead: "TODO — one sentence on what you want to hear about.",
    email: "ghind20@gmail.com",
    socials: [
      { label: "GitHub", href: "https://github.com/nikhil-ghind", handle: "@nikhil-ghind" },
      { label: "LinkedIn", href: "TODO", handle: "TODO" },
    ] as SocialLink[],
  },

  /* --------------------------------------------------------------- footer */
  footer: {
    /** Playful terminal readout, as in the reference theme. */
    terminal: {
      show: true,
      lines: [
        "TODO — a line of system-diagnostic flavour text",
        "TODO — another line",
      ],
    },
  },
};

export type Profile = typeof profile;
