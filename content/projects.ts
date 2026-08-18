/**
 * ---------------------------------------------------------------------------
 * PROJECT CATALOGUE — curated from github.com/nikhil-ghind.
 *
 * Grouped by domain. Descriptions are condensed from each repo's own
 * description; every entry links to its source. Coursework, forks, and empty
 * repos are deliberately excluded.
 *
 * Four of these have longer write-ups in content/work.ts and are cross-linked
 * from here.
 * ---------------------------------------------------------------------------
 */

export type Project = {
  name: string;
  repo: string;
  language: string;
  blurb: string;
  tags: string[];
  /** Slug of the matching write-up in content/work.ts, if any. */
  writeup?: string;
  /** Live demo or write-up, when one exists. */
  demo?: string;
};

export type ProjectGroup = {
  label: string;
  note: string;
  items: Project[];
};

export const githubUrl = "https://github.com/nikhil-ghind";

export const projectGroups: ProjectGroup[] = [
  {
    label: "Distributed systems & storage",
    note: "Consensus, storage engines, and coordination — mostly Go and C++.",
    items: [
      {
        name: "clatterdb",
        repo: "https://github.com/nikhil-ghind/clatterdb",
        language: "Go",
        blurb:
          "Distributed time-series database engine — LSM-tree, WAL, MVCC snapshot isolation, custom query engine, time-based sharding.",
        tags: ["LSM-tree", "MVCC", "Query engine", "Sharding"],
        writeup: "clatterdb",
      },
      {
        name: "raft-kv",
        repo: "https://github.com/nikhil-ghind/raft-kv",
        language: "Go",
        blurb:
          "Distributed key-value store built on the Raft consensus algorithm, with leader election and log replication.",
        tags: ["Raft", "Consensus", "Replication"],
      },
      {
        name: "chophouse",
        repo: "https://github.com/nikhil-ghind/chophouse",
        language: "Go",
        blurb:
          "Master-executor video transcoding pipeline with gRPC, etcd lease-based failure detection, scatter-gather queries, and work stealing.",
        tags: ["gRPC", "etcd", "Work stealing", "Fault tolerance"],
      },
      {
        name: "hermes",
        repo: "https://github.com/nikhil-ghind/hermes",
        language: "Go",
        blurb:
          "Low-latency caching service with a three-tier LRU → Redis → Cassandra read-through/write-through cache and request coalescing.",
        tags: ["Caching", "Redis", "Cassandra", "Low-latency"],
      },
      {
        name: "cluster-runner",
        repo: "https://github.com/nikhil-ghind/cluster-runner",
        language: "Rust",
        blurb:
          "HPC cluster CI runner — Rust/Python job dispatcher with per-job cgroup and namespace isolation across hybrid-cloud Kubernetes.",
        tags: ["cgroups", "Namespaces", "HPC", "Terraform"],
      },
    ],
  },

  {
    label: "Low-latency & systems programming",
    note: "Lock-free data structures, kernel-adjacent code, and the hot path.",
    items: [
      {
        name: "BlitzQueue",
        repo: "https://github.com/nikhil-ghind/BlitzQueue",
        language: "C++17",
        blurb:
          "Lock-free MPMC message queue over a bounded ring buffer — atomics, per-slot sequence counters, cache-line padding. 2M+ msg/sec.",
        tags: ["Lock-free", "MPMC", "gRPC", "Boost.Asio"],
        writeup: "blitzqueue",
      },
      {
        name: "kernel-bench",
        repo: "https://github.com/nikhil-ghind/kernel-bench",
        language: "C++ / CUDA",
        blurb:
          "Transformer attention micro-benchmark: naive/fused/flash GPU kernels vs a bare-metal ARM Cortex-M Q15 path, with Nsight cache-miss profiling.",
        tags: ["CUDA", "Flash attention", "Profiling", "ARM"],
      },
      {
        name: "IoRing",
        repo: "https://github.com/nikhil-ghind/IoRing",
        language: "C++",
        blurb:
          "Async I/O TCP server built on io_uring with lock-free structures, benchmarked against traditional syscall paths.",
        tags: ["io_uring", "Async I/O", "Lock-free"],
      },
      {
        name: "ProcSentinel",
        repo: "https://github.com/nikhil-ghind/ProcSentinel",
        language: "C",
        blurb:
          "Linux kernel module for syscall hooking via ftrace, surfacing events through procfs and a ring buffer.",
        tags: ["Kernel module", "ftrace", "Syscalls"],
      },
    ],
  },

  {
    label: "AI infrastructure & agents",
    note: "RAG systems, LLM serving, observability, and ML platform plumbing.",
    items: [
      {
        name: "Pythia",
        repo: "https://github.com/nikhil-ghind/Pythia",
        language: "Python",
        blurb:
          "Agentic RAG over 10k+ documents — stateful LangGraph agent with MCP tool-calling, self-reflection re-query, and inline citations.",
        tags: ["LangGraph", "MCP", "Pinecone", "RAG"],
        writeup: "pythia",
      },
      {
        name: "babel",
        repo: "https://github.com/nikhil-ghind/babel",
        language: "Python",
        blurb:
          "Multilingual RAG on Cohere Command/Embed/Rerank — hybrid dense + BM25 retrieval, cross-encoder reranking, grounded generation with citations.",
        tags: ["Cohere", "BM25", "Reranking", "Multilingual"],
      },
      {
        name: "diag-triage",
        repo: "https://github.com/nikhil-ghind/diag-triage",
        language: "Python",
        blurb:
          "LLM-integrated observability — ingests kernel/driver diagnostics into Elasticsearch and triages failures with a Claude agent over MCP.",
        tags: ["Elasticsearch", "MCP", "Observability"],
      },
      {
        name: "trace-sleuth",
        repo: "https://github.com/nikhil-ghind/trace-sleuth",
        language: "Python",
        blurb:
          "OpenTelemetry AI-assisted debugging platform with distributed tracing across microservices via Jaeger.",
        tags: ["OpenTelemetry", "Jaeger", "Tracing"],
      },
    ],
  },

  {
    label: "Ranking, recsys & applied ML",
    note: "Retrieval, ranking, and the experimentation around them.",
    items: [
      {
        name: "flickpick",
        repo: "https://github.com/nikhil-ghind/flickpick",
        language: "Python",
        blurb:
          "Two-tower neural retrieval + LightGBM ranking with FAISS, a Redis feature store, mSPRT A/B experimentation, and canary rollouts.",
        tags: ["Two-tower", "FAISS", "LightGBM", "A/B testing"],
      },
      {
        name: "adrank",
        repo: "https://github.com/nikhil-ghind/adrank",
        language: "Python",
        blurb:
          "MMoE multi-task ranking (CTR + CVR) with realtime online training over 40+ features, scored by pCTR × pCVR × value.",
        tags: ["MMoE", "Multi-task", "Online learning"],
      },
      {
        name: "spotlight",
        repo: "https://github.com/nikhil-ghind/spotlight",
        language: "Python",
        blurb:
          "Two-tower dual-encoder retrieval with in-batch negatives and FAISS ANN, evaluated on Recall@K and MRR.",
        tags: ["Dual encoder", "FAISS", "Embeddings"],
      },
      {
        name: "percept_stream",
        repo: "https://github.com/nikhil-ghind/percept_stream",
        language: "Python / C++",
        blurb:
          "DETR fine-tuning with ONNX INT8 quantization and a C++ OpenCV inference pipeline running at 30+ FPS.",
        tags: ["DETR", "ONNX", "Quantization"],
      },
    ],
  },

  {
    label: "Platform & applications",
    note: "Services and products, including the flagship orchestration project.",
    items: [
      {
        name: "cloudplay",
        repo: "https://github.com/nikhil-ghind/cloudplay",
        language: "Java",
        blurb:
          "GPU game-streaming orchestration — Spring Boot microservices allocating GPU-backed sessions over WebRTC, with autoscaling and Terraform IaC.",
        tags: ["Spring Boot", "WebRTC", "Kubernetes", "Terraform"],
        writeup: "cloudplay",
      },
      {
        name: "cf_ai_flashtutor",
        repo: "https://github.com/nikhil-ghind/cf_ai_flashtutor",
        language: "TypeScript",
        blurb:
          "LLM-powered tutoring app built on Cloudflare Workers with edge inference.",
        tags: ["Cloudflare Workers", "LLM", "Edge"],
      },
      {
        name: "orbit",
        repo: "https://github.com/nikhil-ghind/orbit",
        language: "TypeScript",
        blurb:
          "Cross-platform productivity app with offline-first sync and smart notifications.",
        tags: ["Offline-first", "Cross-platform", "Sync"],
      },
      {
        name: "Nidana",
        repo: "https://github.com/nikhil-ghind/Nidana",
        language: "CSS / Python",
        blurb:
          "Portal for early detection of genetic disorders using AI-assisted screening.",
        tags: ["Healthcare", "ML"],
      },
    ],
  },
];

/** Flat list, handy for counts and sitemap generation. */
export const allProjects: Project[] = projectGroups.flatMap((g) => g.items);
