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
export type Note = { title: string; body: string };
export type Credential = {
  title: string;
  org: string;
  href?: string;
  window?: string;
  detail?: string;
};
export type SocialLink = { label: string; href: string; handle?: string };

export type Role = {
  company: string;
  href?: string;
  /** Multiple titles when the same employer covered a promotion. */
  positions: {
    title: string;
    window: string;
    current?: boolean;
    /** Role starts in the future — rendered as scope, not achievements. */
    incoming?: boolean;
    bullets: string[];
  }[];
  location?: string;
  stack: string[];
};

export type SkillGroup = { label: string; items: string[] };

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
  location: "San Jose, CA",

  /* -------------------------------------------------------------------- nav */
  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Work", href: "#work" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],

  /* ------------------------------------------------------------------- hero */
  hero: {
    kicker: "SYS // BACKEND · DISTRIBUTED SYSTEMS · AI INFRASTRUCTURE",
    title:
      "I build high-throughput backend systems that <em>hold under real load</em>.",
    sub: "I spend my time on the parts of a system that decide whether it holds up — storage engines, caching layers, and the messaging paths underneath trading and payments platforms. Five years of that at Interactive Brokers and NetApp, in Java and C++, and I am finishing an MS in Computer Science at San José State alongside it. I am looking for Software Engineer roles now.",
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

  /* -------------------------------------------------- philosophy / notes */
  /**
   * DRAFTED — these are inferred from the résumé's shape, not quoted from it.
   * Worth rewriting in your own voice before the site goes public.
   */
  notes: {
    eyebrow: "DOC // NOTES",
    heading: "How I approach systems work",
    items: [
      {
        title: "Latency is a design constraint, not a tuning phase.",
        body: "Halving a read path from 2.8s to 1.4s came from changing where data lived — a caching tier in front of Elasticsearch, Cassandra, and a distributed SQL store — not from micro-optimising the old path. The same instinct drives the lock-free work-stealing queue behind billion-file traversals: pick the structure that makes the fast case unavoidable.",
      },
      {
        title: "Money-moving systems are judged on their failure modes.",
        body: "A deposit pipeline that clears $550M+ a day is only as good as what it does when a bank link drops mid-transaction. Idempotent retries, circuit breakers, and dead-letter replay are the actual product; the happy path is the easy half. That's what took bank-linking reliability to 99.9% and eliminated duplicate ledger postings during outages.",
      },
    ] as Note[],
  },

  /* -------------------------------------------------------------- experience */
  experience: {
    eyebrow: "DAT // EXPERIENCE",
    heading: "Five years shipping to production",
    roles: [
      {
        company: "NVIDIA",
        href: "https://www.nvidia.com",
        location: "Santa Clara, CA",
        stack: [
          "Python",
          "Bash",
          "Kubernetes",
          "Slurm",
          "HPC",
          "Telemetry",
          "GPU Compute",
        ],
        positions: [
          {
            title: "Software Engineer Intern · AI and Systems Software",
            window: "Fall 2026 — Incoming",
            incoming: true,
            bullets: [
              "Joining the AI and Systems Software team to work on **reliability of large-scale GPU datacenter infrastructure** — triaging failures across compute clusters and separating software faults from configuration and hardware ones.",
              "Correlating **logs and telemetry** to trace job failures back to system-level causes, and reporting on **MTBF/MTBI** reliability metrics to drive infrastructure improvements.",
              "Working across **OS, container, and GPU compute** layers on hardware validation and large-scale workload analysis.",
            ],
          },
        ],
      },
      {
        company: "NetApp",
        href: "https://www.netapp.com",
        stack: ["C++", "PyTorch", "SQLite", "ONTAP", "Multithreading"],
        positions: [
          {
            title: "Software Engineer Intern",
            window: "June 2026 — Present",
            current: true,
            bullets: [
              "Cut metadata scans from **8–10 hours to 45 minutes** across **10B+ files** by rebuilding NetApp's metadata engine as GUFI, a multithreaded C++ indexer with a custom SQL query engine.",
              "Sustained near-linear **multi-core scaling** on billion-file traversals with a **lock-free work-stealing queue**, per-thread database connections, and careful cache-aware memory layout in modern C++.",
              "Accelerated model checkpointing on the **ONTAP** distributed storage platform via **delta checkpointing** in PyTorch, persisting only changed tensor state to cut write time and storage I/O.",
            ],
          },
        ],
      },
      {
        company: "Interactive Brokers",
        href: "https://www.interactivebrokers.com",
        stack: [
          "Java",
          "Spring Boot",
          "Kafka",
          "Kubernetes",
          "Cassandra",
          "Elasticsearch",
          "PostgreSQL",
          "React",
        ],
        positions: [
          {
            title: "Software Engineer II",
            window: "January 2023 — June 2025",
            bullets: [
              "Generated **$200M+ in new business** with an event-driven Open Banking gateway in Java and Spring Boot integrating **Plaid**, fronted by React, serving **500k+ users**.",
              "Halved read latency from **2.8s to 1.4s** with a low-latency Java caching microservice on Kubernetes fronting Elasticsearch, Cassandra, and a distributed SQL store, serving **~100k requests per 10 minutes**.",
              "Cut transaction processing time **90%** by refactoring legacy workflows into an FHSA regulatory-compliance Spring Boot microservice with REST APIs and SQL-backed audit trails shipped into production.",
              "Reduced **mean time to resolve** incidents **60%** with Java log aggregation into Cassandra and Elasticsearch dashboards across distributed trading infrastructure.",
              "Hardened bank-linking reliability to **99.9%** with idempotent retries, circuit breakers, and dead-letter replay on Kafka consumers, eliminating duplicate ledger postings during outages.",
              "Owned services end to end across code review, JUnit/integration testing, and CI/CD release, raising coverage on critical funding paths to **85%+**.",
            ],
          },
          {
            title: "Software Engineer I",
            window: "July 2020 — December 2022",
            bullets: [
              "Enabled processing of **$550M+ in daily deposits** across **23 currencies** by architecting an event-driven Java/Spring pipeline on Kafka over a distributed SQL ledger, cutting unidentified deposits **50%**.",
              "Automated reconciliation with a rules-based matching engine over PostgreSQL, tuning SQL joins, window functions, and indexes to remove **thousands of monthly** manual touches on wire and ACH deposits.",
              "Mentored **5 new engineers** through an onboarding program on Java services, Kafka messaging, and deployment workflows, cutting ramp-up to first production commit.",
            ],
          },
        ],
      },
      {
        company: "Debian",
        href: "https://www.debian.org",
        stack: ["Python", "Open Source"],
        positions: [
          {
            title: "Google Summer of Code — Student Developer",
            window: "May 2019 — August 2019",
            bullets: [
              "Built a Python web crawler for **open-source security tracking** that normalized vulnerability patches across upstream repositories into structured records.",
            ],
          },
        ],
      },
    ] as Role[],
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
        location: "San Jose, CA",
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
    email: "nikhilghind19@gmail.com",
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
