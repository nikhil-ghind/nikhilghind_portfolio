/**
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH for all site copy.
 *
 * Populated from Nikhil_Ghind_Resume.pdf (served at /resume) and the public
 * GitHub profile. Every section reads from this file — components never
 * hardcode copy.
 *
 * Convention: wrapping a phrase in <em> lifts it to the accent colour (pure
 * white in dark mode). Emphasis is brightness, not hue. One per heading.
 * ---------------------------------------------------------------------------
 */

export type NavItem = { label: string; href: string };
export type Decision = {
  chose: string;
  over: string;
  why: string;
  /** What the choice cost. A trade-off with no downside is not a trade-off. */
  cost: string;
  ref: string;
};
export type Credential = {
  title: string;
  org: string;
  href?: string;
  window?: string;
  detail?: string;
};
export type SocialLink = { label: string; href: string; handle?: string };

export type SkillGroup = { label: string; items: string[] };

export type TimelineEntry = {
  id: string;
  org: string;
  href?: string;
  title: string;
  window: string;
  state: "incoming" | "current" | "past";
  summary: string;
  stack: string[];
  /** Only for a role that has not started — shown in place of shipped work. */
  scope?: string[];
};

export type ProfessionalProject = {
  /** Timeline entry id this shipped under. */
  roleId: string;
  title: string;
  org: string;
  window: string;
  outcome: string;
  detail: string;
  stack: string[];
};

/** One era of work, and how deep in the stack it sat. */
export type StackEra = {
  id: string;
  org: string;
  /** Column header. Kept short so four columns fit without truncation. */
  short: string;
  window: string;
  /** Layer ids this era actually worked at. */
  layers: string[];
  detail: string;
};

export type StackLayer = { id: string; label: string; hint: string };

export type EducationItem = {
  org: string;
  href?: string;
  location?: string;
  title: string;
  window?: string;
  /** Currently enrolled — renders the same live marker as a current role. */
  current?: boolean;
  gpa?: string;
  coursework: string[];
};

export const profile = {
  /* ---------------------------------------------------------------- identity */
  name: "Nikhil Ghind",
  role: "Software Engineer",
  /**
   * Drives canonical URLs, OG tags, and the sitemap. Currently the live Vercel
   * deployment — change this to a custom domain when you point one at the site.
   */
  siteUrl: "https://nikhilghind-portfolio.vercel.app",
  photo: "/nghind_image.jpg",
  resumeHref: "/resume",
  location: "Bay Area, CA",

  /* -------------------------------------------------------------------- nav */
  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],

  /* ------------------------------------------------------------------- hero */
  hero: {
    kicker: "Backend · Distributed systems · AI infrastructure",
    title:
      "I build high-throughput backend systems that <em>hold under real load</em>.",
    sub: "I spend my time on the parts of a system that decide whether it holds up — storage engines, caching layers, and the messaging paths underneath trading and payments platforms. Five years of that at Interactive Brokers and NetApp, in Java and C++, and I am finishing an MS in Computer Science at San José State alongside it. I am looking for Software Engineer roles now.",
    /**
     * Phone variant. Keeps all four facts the long one carries — what I work
     * on, where, the degree, and the job search — in half the words.
     */
    subShort:
      "Backend and distributed systems — five years across trading and payments infrastructure at Interactive Brokers and NetApp. Finishing an MS at San José State, and looking for Software Engineer roles now.",
    availability: {
      show: true,
      label: "Open to SWE roles — backend, distributed systems, AI infra",
    },
    actions: [
      { label: "See the work", href: "#work", variant: "primary" as const },
      { label: "Résumé", href: "/resume", variant: "ghost" as const },
    ],
  },

  /* ------------------------------------------------------- trust / logo row */
  trust: {
    label: "BUILT AT",
    items: [
      { label: "NVIDIA", href: "https://www.nvidia.com" },
      { label: "NetApp", href: "https://www.netapp.com" },
      { label: "Interactive Brokers", href: "https://www.interactivebrokers.com" },
      { label: "Debian · GSoC", href: "https://www.debian.org" },
      { label: "SJSU", href: "https://www.sjsu.edu" },
    ],
  },

  /* --------------------------------------------------------------- decisions */
  /**
   * Real trade-offs from the work above, each naming what was rejected and
   * why. Judgment is easier to believe when it is shown as a choice with a
   * cost than when it is asserted as a principle.
   */
  decisions: {
    eyebrow: "DEC // TRADE-OFFS",
    heading: "Decisions worth defending",
    items: [
      {
        chose: "Lock-free ring buffer",
        over: "Mutex-guarded queue",
        why: "Under contention the lock was the throughput ceiling, not the work. Per-slot sequence counters make the handoff safe without serialising every producer through one owner.",
        cost: "Memory ordering has to be right at every step; there is no lock to hide behind.",
        ref: "BlitzQueue",
      },
      {
        chose: "Best-fit placement",
        over: "First-fit placement",
        why: "First fit spreads sessions across every GPU host and strands capacity on all of them. Best fit packs hosts densely, so whole machines drain and can be returned to the pool.",
        cost: "More expensive to compute per placement, and it needs accurate live capacity.",
        ref: "CloudPlay",
      },
      {
        chose: "LSM-tree",
        over: "B-tree",
        why: "Time-series writes are almost entirely appends at the current timestamp. An LSM turns every disk write sequential and defers the tidying to compaction, off the write path.",
        cost: "Reads may touch several sorted runs, and compaction spends I/O in the background.",
        ref: "ClatterDB",
      },
      {
        chose: "A caching tier in front",
        over: "Optimising the existing queries",
        why: "The read path crossed Elasticsearch, Cassandra and a distributed SQL store. Tuning each one had a floor; moving where the data lived did not. Latency went 2.8s to 1.4s.",
        cost: "A cache is a second source of truth, with invalidation to get right.",
        ref: "Interactive Brokers",
      },
      {
        chose: "Idempotent retries with dead-letter replay",
        over: "At-most-once delivery",
        why: "A bank link that drops mid-transaction must not post a duplicate ledger entry. Making every consumer safe to retry took bank-linking reliability to 99.9%.",
        cost: "Every handler needs a stable idempotency key, and the dead-letter path needs owning.",
        ref: "Interactive Brokers",
      },
      {
        chose: "Delta checkpointing",
        over: "Full model snapshots",
        why: "Most tensor state does not change between checkpoints, so writing all of it spends storage I/O to persist what is already on disk.",
        cost: "Restore has to reassemble from a base plus deltas rather than reading one file.",
        ref: "NetApp · ONTAP",
      },
    ] as Decision[],
  },

  /* -------------------------------------------------------------- experience */
  /**
   * The career arc only. Deliberately thin — what was actually built lives in
   * `professionalProjects` below, so this reads as a timeline rather than a
   * résumé with bullet lists.
   */
  experience: {
    eyebrow: "DAT // EXPERIENCE",
    heading: "Five years shipping to production",
    lead: "From payments and trading infrastructure at the service tier, down to storage engines and GPU datacenters.",
    timeline: [
      {
        id: "nvidia",
        org: "NVIDIA",
        href: "https://www.nvidia.com",
        title: "Software Engineer Intern · AI and Systems Software",
        window: "Fall 2026",
        state: "incoming",
        summary:
          "Joining to work on the reliability of large-scale GPU datacenter infrastructure — failure triage, telemetry correlation, and MTBF/MTBI reporting across compute clusters.",
        stack: ["Python", "Bash", "Kubernetes", "Slurm", "HPC"],
        /* Nothing shipped yet, so the column carries scope instead. */
        scope: [
          "Triage failures across large compute clusters",
          "Correlate logs and telemetry to system-level causes",
          "Report MTBF/MTBI to drive infrastructure work",
        ],
      },
      {
        id: "netapp",
        org: "NetApp",
        href: "https://www.netapp.com",
        title: "Software Engineer Intern",
        window: "June 2026 — August 2026",
        state: "past",
        summary:
          "Rebuilding metadata tooling for billion-file storage estates in modern C++, and cutting checkpoint cost for PyTorch models on ONTAP.",
        stack: ["C++", "PyTorch", "SQLite", "ONTAP"],
      },
      {
        id: "ibkr2",
        org: "Interactive Brokers",
        href: "https://www.interactivebrokers.com",
        title: "Software Engineer II",
        window: "January 2023 — June 2025",
        state: "past",
        summary:
          "Owned funding and Open Banking services end to end — build, review, test, release — for a platform serving 500k+ users.",
        stack: ["Java", "Spring Boot", "Kafka", "Kubernetes", "React"],
      },
      {
        id: "ibkr1",
        org: "Interactive Brokers",
        href: "https://www.interactivebrokers.com",
        title: "Software Engineer I",
        window: "July 2020 — December 2022",
        state: "past",
        summary:
          "Built the event-driven deposit and reconciliation pipeline behind the firm's daily cash flow, and mentored five engineers onto it.",
        stack: ["Java", "Spring", "Kafka", "PostgreSQL"],
      },
      {
        id: "debian",
        org: "Debian",
        href: "https://www.debian.org",
        title: "Google Summer of Code — Student Developer",
        window: "May 2019 — August 2019",
        state: "past",
        summary:
          "Wrote a Python crawler for open-source security tracking, normalising vulnerability patches across upstream repositories.",
        stack: ["Python", "Open Source"],
      },
    ] as TimelineEntry[],
  },

  /* --------------------------------------------------- professional projects */
  /**
   * What was actually built on the job. These were the résumé bullets; as
   * discrete projects they carry their own outcome and stack, which is how a
   * reader can compare them against the open-source work.
   */
  professionalProjects: {
    eyebrow: "DAT // PROFESSIONAL WORK",
    heading: "Built on the job",
    lead: "Systems shipped into production at NetApp, Interactive Brokers, and Debian.",
    items: [
      {
        roleId: "netapp",
        title: "GUFI metadata indexer",
        org: "NetApp",
        window: "2026",
        outcome: "8–10 hours → 45 minutes",
        detail:
          "Rebuilt the metadata engine as a multithreaded C++ indexer with a custom SQL query engine, cutting full scans across 10B+ files from most of a working day to under an hour.",
        stack: ["C++", "SQLite", "Multithreading"],
      },
      {
        roleId: "netapp",
        title: "Lock-free billion-file traversal",
        org: "NetApp",
        window: "2026",
        outcome: "near-linear multi-core scaling",
        detail:
          "Sustained scaling on billion-file traversals with a lock-free work-stealing queue, per-thread database connections, and cache-aware memory layout in modern C++.",
        stack: ["C++", "Lock-free", "Concurrency"],
      },
      {
        roleId: "netapp",
        title: "Delta checkpointing on ONTAP",
        org: "NetApp",
        window: "2026",
        outcome: "reduced write time and storage I/O",
        detail:
          "Accelerated model checkpointing on the ONTAP distributed storage platform by persisting only changed tensor state rather than full snapshots.",
        stack: ["PyTorch", "ONTAP", "Distributed storage"],
      },
      {
        roleId: "ibkr2",
        title: "Open Banking gateway",
        org: "Interactive Brokers",
        window: "2023 — 25",
        outcome: "$200M+ in new business",
        detail:
          "Event-driven gateway in Java and Spring Boot integrating Plaid, fronted by React, serving 500k+ users.",
        stack: ["Java", "Spring Boot", "Plaid", "React"],
      },
      {
        roleId: "ibkr2",
        title: "Low-latency caching microservice",
        org: "Interactive Brokers",
        window: "2023 — 25",
        outcome: "2.8s → 1.4s read latency",
        detail:
          "Caching tier on Kubernetes fronting Elasticsearch, Cassandra, and a distributed SQL store, serving ~100k requests per 10 minutes.",
        stack: ["Java", "Kubernetes", "Elasticsearch", "Cassandra"],
      },
      {
        roleId: "ibkr2",
        title: "Bank-linking reliability",
        org: "Interactive Brokers",
        window: "2023 — 25",
        outcome: "99.9% reliability",
        detail:
          "Hardened Kafka consumers with idempotent retries, circuit breakers, and dead-letter replay, eliminating duplicate ledger postings during outages.",
        stack: ["Kafka", "Java", "Fault tolerance"],
      },
      {
        roleId: "ibkr2",
        title: "FHSA regulatory-compliance service",
        org: "Interactive Brokers",
        window: "2023 — 25",
        outcome: "90% faster transaction processing",
        detail:
          "Refactored legacy workflows into a Spring Boot microservice with REST APIs and SQL-backed audit trails, shipped into production.",
        stack: ["Spring Boot", "REST", "SQL"],
      },
      {
        roleId: "ibkr2",
        title: "Observability for trading infrastructure",
        org: "Interactive Brokers",
        window: "2023 — 25",
        outcome: "60% lower mean time to resolve",
        detail:
          "Java log aggregation into Cassandra with Elasticsearch dashboards, across distributed trading infrastructure.",
        stack: ["Java", "Cassandra", "Elasticsearch"],
      },
      {
        roleId: "ibkr1",
        title: "Multi-currency deposit pipeline",
        org: "Interactive Brokers",
        window: "2020 — 22",
        outcome: "$550M+ processed daily",
        detail:
          "Event-driven Java/Spring pipeline on Kafka over a distributed SQL ledger, handling 23 currencies and cutting unidentified deposits by 50%.",
        stack: ["Java", "Spring", "Kafka", "Distributed SQL"],
      },
      {
        roleId: "ibkr1",
        title: "Automated reconciliation engine",
        org: "Interactive Brokers",
        window: "2020 — 22",
        outcome: "thousands of manual touches removed monthly",
        detail:
          "Rules-based matching engine over PostgreSQL, tuning joins, window functions, and indexes across wire and ACH deposits.",
        stack: ["PostgreSQL", "SQL", "Java"],
      },
      {
        roleId: "debian",
        title: "Open-source security crawler",
        org: "Debian · GSoC",
        window: "2019",
        outcome: "normalised upstream patch data",
        detail:
          "Python web crawler for open-source security tracking, turning vulnerability patches across upstream repositories into structured records.",
        stack: ["Python", "Crawling"],
      },
    ] as ProfessionalProject[],
  },

  /* ----------------------------------------------------------------- skills */
  skills: {
    eyebrow: "SYS // SKILLS",
    heading: "Toolkit",
    lead: "Grouped by how I actually reach for them — language, then fundamentals, then the platform layer.",
    groups: [
      {
        label: "Languages",
        items: [
          "Java",
          "C++ (11/14/17/20)",
          "Python",
          "Go",
          "C",
          "SQL",
          "JavaScript / TypeScript",
        ],
      },
      {
        label: "Fundamentals",
        items: [
          "Data Structures & Algorithms",
          "Concurrency",
          "Lock-Free Programming",
          "Operating Systems",
          "Distributed Systems",
          "System Design",
        ],
      },
      {
        label: "Backend & Data",
        items: [
          "Spring Boot",
          "REST",
          "gRPC",
          "Node.js",
          "React",
          "Kafka",
          "Elasticsearch",
          "Redis",
          "Spark",
          "PostgreSQL",
          "Cassandra",
          "MongoDB",
          "PyTorch",
        ],
      },
      {
        label: "Cloud & Tools",
        items: [
          "Linux",
          "Docker",
          "Kubernetes",
          "AWS",
          "Terraform",
          "Git",
          "CMake",
          "Google Test",
          "CI/CD",
        ],
      },
    ] as SkillGroup[],
  },

  /* -------------------------------------------------------------- education */
  education: {
    eyebrow: "DAT // EDUCATION",
    heading: "Education",
    items: [
      {
        org: "San José State University",
        href: "https://www.sjsu.edu",
        location: "Bay Area, CA",
        title: "Master of Science, Computer Science",
        window: "August 2025 — Expected May 2027",
        current: true,
        gpa: "GPA 3.7 / 4.0",
        coursework: [
          "Distributed Systems",
          "Software Design",
          "Machine Learning",
        ],
      },
      {
        org: "University of Mumbai",
        // mu.ac.in had no reachable host when links were verified
        title: "Bachelor of Engineering, Computer Engineering",
        gpa: "GPA 3.74 / 4.0",
        coursework: [
          "Data Structures & Algorithms",
          "Operating Systems",
          "Probability and Statistics",
        ],
      },
    ] as EducationItem[],
  },

  /* ------------------------------------------------------------------ about */
  about: {
    eyebrow: "DOC // ABOUT",
    heading: "Background",
    lead: "Five years of the same instinct applied further and further down the stack.",
    body: [
      "I started on money-moving systems at Interactive Brokers — the deposit pipeline, the Open Banking gateway, the caching and observability layers that kept them fast and debuggable. That work lives at the service tier: Java, Spring, Kafka, and a lot of thinking about what happens when a bank link drops mid-transaction.",
      "Since then the work has moved closer to the metal. At NetApp I rebuilt a metadata engine as a multithreaded C++ indexer with its own query engine, and shipped delta checkpointing for PyTorch models on ONTAP. In Fall 2026 I join NVIDIA's AI and Systems Software organisation, working on the reliability of large-scale GPU infrastructure.",
      "Outside of work I build in the open — storage engines, lock-free data structures, agentic RAG systems. Most of what is on this page has a repository attached.",
    ],

    /**
     * The career as a descent through the stack. Layers run from the product
     * surface down to the hardware; each era marks the layers it actually
     * touched, so the trajectory is visible rather than asserted.
     */
    stack: {
      layers: [
        { id: "product", label: "Product & APIs", hint: "what a user touches" },
        { id: "services", label: "Services & messaging", hint: "Java · Spring · Kafka" },
        { id: "data", label: "Data & caching", hint: "Redis · Cassandra · Elasticsearch" },
        { id: "storage", label: "Storage engines", hint: "indexes · LSM · B-trees" },
        { id: "kernel", label: "OS & kernel", hint: "threads · syscalls · memory" },
        { id: "hardware", label: "Hardware & GPU", hint: "PCIe · NVLink · datacenter" },
      ] as StackLayer[],
      eras: [
        {
          id: "ibkr1",
          short: "IBKR",
          org: "Interactive Brokers",
          window: "2020 — 22",
          layers: ["product", "services", "data"],
          detail: "Event-driven deposit pipeline clearing $550M+ daily across 23 currencies, over a distributed SQL ledger.",
        },
        {
          id: "ibkr2",
          short: "IBKR",
          org: "Interactive Brokers",
          window: "2023 — 25",
          layers: ["product", "services", "data"],
          detail: "Open Banking gateway serving 500k+ users, plus the caching tier that halved read latency from 2.8s to 1.4s.",
        },
        {
          id: "netapp",
          short: "NetApp",
          org: "NetApp",
          window: "2026",
          layers: ["data", "storage", "kernel"],
          detail: "Multithreaded C++ metadata indexer over 10B+ files, with a lock-free work-stealing queue and cache-aware layout.",
        },
        {
          id: "nvidia",
          short: "NVIDIA",
          org: "NVIDIA",
          window: "2026 →",
          layers: ["kernel", "hardware"],
          detail: "Reliability of large-scale GPU datacenter infrastructure — failure triage across compute clusters.",
        },
      ] as StackEra[],
    },

    achievements: [
      {
        title: "1st Place — Smart India Hackathon 2020",
        org: "Led a 4-member team; expanded Open Banking to 1M+ European customers.",
        href: "https://www.sih.gov.in",
      },
      {
        title: "Published research",
        org: "Int'l Journal of Future Generation Communication and Networking; presented at ICCTAW and ICRACT.",
      },
    ] as Credential[],
  },

  /* ---------------------------------------------------------------- contact */
  contact: {
    eyebrow: "SYS // CONTACT",
    heading: "Open to Software Engineer roles",
    lead: "Looking for Software Engineer roles in backend, distributed systems, and AI infrastructure. Happy to talk about systems work, storage, or anything in the repositories above.",
    email: "nikhilghind29@gmail.com",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/nikhil-ghind",
        handle: "@nikhil-ghind",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/nikhil-ghind",
        handle: "in/nikhil-ghind",
      },
      {
        label: "Résumé",
        href: "/resume",
        handle: "PDF",
      },
    ] as SocialLink[],
  },

  /* --------------------------------------------------------------- footer */
  footer: {
    terminal: {
      show: true,
      lines: [
        "whoami → nikhil ghind · backend + distributed systems · san jose, ca",
        "uptime → 5 yrs production · $550M+/day cleared · 10B+ files indexed",
        "status → open to software engineer roles",
      ],
    },
  },
};

export type Profile = typeof profile;
