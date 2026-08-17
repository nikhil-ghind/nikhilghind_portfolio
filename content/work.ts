/**
 * ---------------------------------------------------------------------------
 * CASE STUDIES
 *
 * Each entry renders twice:
 *   1. as a row in the Work section on the homepage (meta column + beats)
 *   2. as a full page at /work/<slug>
 *
 * Structure follows the reference theme: a hook, then named "beats"
 * (Problem / Move / Result) rather than a wall of prose. Beats are what make
 * the section skimmable — keep each one to a sentence or two.
 *
 * Add or remove entries freely; the homepage and routes both derive from
 * this array. Set `caseStudies = []` to hide the Work section entirely.
 * ---------------------------------------------------------------------------
 */

export type Beat = { term: string; detail: string };

export type CaseStudy = {
  /** URL segment: /work/<slug> */
  slug: string;
  title: string;
  /** One-line hook shown under the title. */
  hook: string;
  /** Left meta column on the homepage row. */
  meta: {
    org: string;
    role: string;
    window: string;
    /** Headline outcome — rendered in the accent colour. */
    outcome: string;
  };
  /** Tech / tooling chips. */
  stack: string[];
  /** Named beats — the skimmable spine of the story. */
  beats: Beat[];
  /** Longer detail, only shown on the /work/<slug> page. */
  detail: {
    /** Paragraphs of context, rendered on the serif essay surface. */
    context: string[];
    /** Bullet list of specific contributions. */
    contributions: string[];
    /** Closing outcome paragraphs. */
    results: string[];
  };
  /** Optional external link (repo, live site). */
  links?: { label: string; href: string }[];
  /** Optional screenshot in /public. Falls back to a placeholder frame. */
  image?: string | null;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "case-one",
    title: "TODO — Case study one",
    hook: "TODO — one line that states the outcome, not the assignment.",
    meta: {
      org: "TODO — company or client",
      role: "TODO — your role",
      window: "TODO — e.g. 2023–2024",
      outcome: "TODO — the headline number",
    },
    stack: ["TODO", "TODO", "TODO"],
    beats: [
      { term: "Problem", detail: "TODO — what was actually broken, in concrete terms." },
      { term: "Move", detail: "TODO — the decision you made and what you traded away." },
      { term: "Result", detail: "TODO — the measured outcome, with the number." },
    ],
    detail: {
      context: [
        "TODO — set the scene: the system, the constraints, the stakes.",
        "TODO — why the obvious approach wasn't the right one.",
      ],
      contributions: [
        "TODO — a specific thing you built or decided.",
        "TODO — another specific thing.",
      ],
      results: ["TODO — what shipped and what it changed, quantified."],
    },
    links: [],
    image: null,
  },
  {
    slug: "case-two",
    title: "TODO — Case study two",
    hook: "TODO — one line that states the outcome, not the assignment.",
    meta: {
      org: "TODO — company or client",
      role: "TODO — your role",
      window: "TODO",
      outcome: "TODO — the headline number",
    },
    stack: ["TODO", "TODO"],
    beats: [
      { term: "Problem", detail: "TODO" },
      { term: "Move", detail: "TODO" },
      { term: "Result", detail: "TODO" },
    ],
    detail: {
      context: ["TODO"],
      contributions: ["TODO"],
      results: ["TODO"],
    },
    links: [],
    image: null,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
