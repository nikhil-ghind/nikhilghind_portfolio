/**
 * ---------------------------------------------------------------------------
 * MEMORY BANK — facts the site and GitHub cannot supply.
 *
 * This is the one file here you write by hand. Everything else in the
 * assistant's knowledge is derived: repositories from GitHub, career detail
 * from content/*.ts, the résumé from the PDF.
 *
 * READ THIS BEFORE ADDING ANYTHING:
 * The assistant tells visitors what is in here. It is a script, not a private
 * notebook. Every entry is sent to Google on requests that match it, and is
 * committed to this repository. Write only what you would be comfortable
 * saying, unprompted, to a recruiter you had just met.
 *
 * Entries marked TODO are unanswered — the assistant will say it does not know
 * rather than guess, so an unfinished entry is safe, just unhelpful. Delete any
 * you would rather it never discuss.
 * ---------------------------------------------------------------------------
 */

export type MemoryEntry = {
  /** What a visitor is likely to ask. Used for matching, so phrase it their way. */
  q: string;
  /** The answer, in your voice. Keep it to a sentence or two. */
  a: string;
  /** Extra words a visitor might use for the same question. */
  aka?: string[];
};

export const memory: MemoryEntry[] = [
  /* ----------------------------------------------------- availability */
  {
    q: "Is he open to relocation?",
    a: "TODO — e.g. Based in the Bay Area and open to relocating for the right role, or remote-first.",
    aka: ["relocate", "move", "where based", "location", "remote"],
  },
  {
    q: "What kind of roles is he looking for?",
    a: "Software Engineer roles in backend, distributed systems and AI infrastructure. He is most interested in work close to the systems layer — storage, concurrency, and the infrastructure under ML rather than modelling itself.",
    aka: ["what roles", "looking for", "interested in", "job search", "hiring"],
  },
  {
    q: "When is he available to start?",
    a: "TODO — e.g. Available from May 2027 on graduation, or earlier for internships.",
    aka: ["start date", "notice period", "when can he join", "availability"],
  },
  {
    q: "Does he need visa sponsorship?",
    a: "TODO — answer only if you want this public. Delete this entry otherwise; the assistant will then say it does not have that detail and point to email.",
    aka: ["visa", "sponsorship", "work authorization", "h1b", "opt", "cpt"],
  },

  /* ------------------------------------------------------- preferences */
  {
    q: "Backend or machine learning?",
    a: "TODO — e.g. Backend and infrastructure first. The ML work is infrastructure-shaped: serving, checkpointing, retrieval pipelines, rather than research.",
    aka: ["prefer", "backend vs ml", "specialise", "focus"],
  },
  {
    q: "What size of company does he want?",
    a: "TODO — e.g. No strong preference; cares more about owning a system end to end than headcount.",
    aka: ["startup", "big company", "team size", "company size"],
  },
  {
    q: "What is he learning right now?",
    a: "TODO — e.g. GPU systems and CUDA, ahead of the NVIDIA internship.",
    aka: ["learning", "studying", "currently", "next"],
  },

  /* -------------------------------------------------------- background */
  {
    q: "Why did he leave Interactive Brokers?",
    a: "TODO — keep this generous and forward-looking, e.g. To do a full-time MS and move closer to systems work.",
    aka: ["leave", "left ibkr", "why quit", "why move"],
  },
  {
    q: "What is he most proud of?",
    a: "TODO — e.g. The GUFI indexer at NetApp: taking billion-file scans from most of a working day to 45 minutes.",
    aka: ["proud", "best work", "favourite project", "biggest achievement"],
  },
  {
    q: "How should someone contact him?",
    a: "By email at nikhilghind29@gmail.com. He is also on GitHub at github.com/nikhil-ghind and LinkedIn at linkedin.com/in/nikhil-ghind.",
    aka: ["contact", "reach", "email", "get in touch"],
  },
];
