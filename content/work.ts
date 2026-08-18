/**
 * ---------------------------------------------------------------------------
 * SELECTED WORK — projects with a longer write-up at /work/<slug>.
 *
 * Sourced from the résumé's Projects section plus the most substantial recent
 * repository. Broader repo catalogue lives in content/projects.ts.
 * ---------------------------------------------------------------------------
 */

export type Beat = { term: string; detail: string };

export type WorkItem = {
  slug: string;
  title: string;
  /** Problem class. Says what kind of engineering this is at a glance. */
  domain: string;
  hook: string;
  meta: {
    org: string;
    role: string;
    window: string;
    outcome: string;
  };
  stack: string[];
  beats: Beat[];
  detail: {
    context: string[];
    contributions: string[];
    results: string[];
  };
  links?: { label: string; href: string }[];
};

export const selectedWork: WorkItem[] = [
  {
    slug: "cloudplay",
    title: "CloudPlay — GPU game-streaming orchestration",
    domain: "Orchestration",
    hook: "Four Spring Boot microservices that place live game sessions onto a pool of GPU hosts, and reclaim them the moment a session dies.",
    meta: {
      org: "Personal project",
      role: "Sole engineer",
      window: "2026",
      outcome: "Best-fit bin-packing across an autoscaled EKS GPU pool",
    },
    stack: [
      "Java",
      "Spring Boot",
      "WebRTC",
      "Redis / Lua",
      "Kubernetes",
      "Terraform",
      "AWS EKS",
    ],
    beats: [
      {
        term: "Problem",
        detail:
          "GPU hosts are expensive and game sessions are long-lived and stateful. Naive scheduling either fragments the pool or leaks capacity when clients disappear without signing off.",
      },
      {
        term: "Move",
        detail:
          "Split the system into four services — API gateway, session orchestrator, WebRTC SDP/ICE signaling, and a distributed node registry — and made every reservation an atomic Redis/Lua operation guarded by a heartbeat lease.",
      },
      {
        term: "Result",
        detail:
          "A best-fit bin-packing allocator keeps the pool dense, crashed sessions self-release when their lease lapses, and a demand-based autoscaler drives Kubernetes Deployments and HPAs over a Terraform-provisioned EKS GPU pool.",
      },
    ],
    detail: {
      context: [
        "Streaming a game is not a request/response problem. A session occupies a specific GPU for as long as the player keeps playing, negotiates a peer connection that can fail independently of the control plane, and has no reliable way to tell you it has ended — the client just stops.",
        "That combination makes the interesting work allocation and reclamation rather than throughput. Pack sessions too loosely and you pay for idle GPUs; pack them without a liveness mechanism and capacity quietly disappears every time a client crashes.",
      ],
      contributions: [
        "Built four Spring Boot microservices: an API gateway, a session orchestrator, a WebRTC SDP/ICE signaling service, and a distributed node registry tracking per-host GPU capacity.",
        "Implemented a best-fit bin-packing allocator that places each session on the most-loaded host that still fits it, keeping the pool dense instead of fragmented.",
        "Made reservations atomic with Redis/Lua scripts, so two concurrent requests can never double-book the same GPU.",
        "Attached a heartbeat lease to every reservation — when a session stops renewing, the capacity self-releases without operator intervention.",
        "Drove Kubernetes Deployments and HPAs from a demand-based autoscaler over an EKS GPU pool provisioned with Terraform.",
      ],
      results: [
        "The control plane holds a correct view of GPU capacity under concurrent placement and abrupt client loss — the two failure modes that make naive schedulers leak capacity.",
      ],
    },
    links: [
      { label: "Source on GitHub", href: "https://github.com/nikhil-ghind/cloudplay" },
    ],
  },

  {
    slug: "blitzqueue",
    title: "BlitzQueue — lock-free MPMC message queue",
    domain: "Concurrency",
    hook: "A bounded multi-producer/multi-consumer queue in C++17 that sustains 2M+ messages/sec, benchmarked against a mutex baseline.",
    meta: {
      org: "Personal project",
      role: "Sole engineer",
      window: "2026",
      outcome: "2M+ messages/sec",
    },
    stack: ["C++17", "Atomics", "gRPC", "Boost.Asio", "Google Test"],
    beats: [
      {
        term: "Problem",
        detail:
          "A mutex-guarded queue serialises every producer and consumer through one lock. Under contention that lock, not the work, becomes the throughput ceiling.",
      },
      {
        term: "Move",
        detail:
          "Built a bounded ring buffer coordinated purely by atomics and per-slot sequence counters, with explicit memory ordering at each step and cache-line padding to keep hot indices off the same line.",
      },
      {
        term: "Result",
        detail:
          "2M+ messages/sec sustained, measured against a mutex implementation under Google Test, and exposed as a broker over gRPC and Boost.Asio with backpressure.",
      },
    ],
    detail: {
      context: [
        "Lock-free queues are easy to get subtly wrong. A per-slot sequence counter tells producers and consumers whether a slot is ready for them without a shared lock, but only if every load and store carries the right memory ordering — too weak and you read torn state, too strong and you have thrown away the reason for doing this at all.",
        "The other half of the problem is layout. Producer and consumer indices that share a cache line will ping-pong that line between cores on every operation, and the resulting false sharing can erase the gains from going lock-free in the first place.",
      ],
      contributions: [
        "Implemented a bounded ring buffer with per-slot sequence counters, using atomics and explicit acquire/release ordering rather than a shared lock.",
        "Padded hot indices to cache-line boundaries to eliminate false sharing between producers and consumers.",
        "Exposed the queue as a network broker over gRPC and Boost.Asio, with backpressure so producers slow down instead of overrunning the buffer.",
        "Benchmarked against a mutex-guarded baseline under Google Test to keep the comparison honest and repeatable.",
      ],
      results: [
        "Sustained 2M+ messages/sec, with the mutex baseline measured in the same harness so the speedup is attributable to the queue design rather than the benchmark setup.",
      ],
    },
    links: [
      { label: "Source on GitHub", href: "https://github.com/nikhil-ghind/BlitzQueue" },
    ],
  },

  {
    slug: "pythia",
    title: "Pythia — agentic RAG over 10k+ documents",
    domain: "Retrieval",
    hook: "A stateful LangGraph agent that routes, retrieves, reflects, and re-queries when its own context looks weak — cutting response latency 40%.",
    meta: {
      org: "Personal project",
      role: "Sole engineer",
      window: "2026",
      outcome: "40% lower response latency",
    },
    stack: [
      "Python",
      "LangGraph",
      "MCP",
      "Pinecone",
      "FastAPI",
      "AWS",
      "LangFuse",
    ],
    beats: [
      {
        term: "Problem",
        detail:
          "Single-shot RAG answers confidently from whatever the first retrieval returns. When that context is thin or off-topic, the model has no mechanism to notice or recover.",
      },
      {
        term: "Move",
        detail:
          "Modelled the pipeline as an explicit LangGraph state machine — route → retrieve → reflect → generate — with MCP tool-calling over 500k+ chunks in Pinecone and a re-query loop triggered by low-confidence context.",
      },
      {
        term: "Result",
        detail:
          "Grounded answers with inline citations, served from FastAPI on AWS with caching and async fan-out that cut response latency 40%, and retrieval quality tracked through LangFuse evaluations.",
      },
    ],
    detail: {
      context: [
        "Retrieval quality, not generation quality, is usually what makes a RAG system feel unreliable. If the retrieved chunks don't contain the answer, a capable model will still produce fluent text — it just won't be grounded in anything.",
        "The fix is to make the pipeline capable of judging its own inputs. That means an explicit state machine rather than a single chain, so there is somewhere for a reflection step to live and something for it to loop back to.",
      ],
      contributions: [
        "Built a stateful LangGraph agent with an explicit route → retrieve → reflect → generate cycle.",
        "Wired MCP tool-calling over 500k+ document chunks indexed in Pinecone.",
        "Added a self-correction path that re-queries when the retrieved context scores low-confidence, instead of generating from weak evidence.",
        "Grounded every answer with inline citations back to source chunks.",
        "Served the agent from FastAPI on AWS, adding caching and async fan-out across retrieval calls.",
        "Instrumented retrieval quality and regression tracking through LangFuse evaluations.",
      ],
      results: [
        "Caching and async fan-out cut response latency 40%, and LangFuse evaluations made retrieval regressions visible as the corpus grew rather than surfacing as user-reported bad answers.",
      ],
    },
    links: [
      { label: "Source on GitHub", href: "https://github.com/nikhil-ghind/Pythia" },
      { label: "Related — Sage (LangGraph + MCP)", href: "https://github.com/nikhil-ghind/sage" },
      { label: "Related — Babel (multilingual RAG)", href: "https://github.com/nikhil-ghind/babel" },
    ],
  },

  {
    slug: "clatterdb",
    title: "ClatterDB — distributed time-series database engine",
    domain: "Storage engine",
    hook: "A storage engine written from the bottom up in Go: LSM-tree, write-ahead log, MVCC snapshot isolation, and a hand-rolled query engine.",
    meta: {
      org: "Personal project",
      role: "Sole engineer",
      window: "2026",
      outcome: "Full engine — storage, transactions, and query planning",
    },
    stack: [
      "Go",
      "LSM-tree",
      "Write-ahead log",
      "MVCC",
      "Query planner",
      "Sharding",
    ],
    beats: [
      {
        term: "Problem",
        detail:
          "Time-series workloads are write-heavy and append-mostly, which punishes B-tree storage and rewards a design built around sequential writes and background compaction.",
      },
      {
        term: "Move",
        detail:
          "Built the engine in layers — WAL for durability, LSM-tree for write throughput, MVCC for snapshot isolation — then a query engine (parser, planner, executor) and time-based sharding on top.",
      },
      {
        term: "Result",
        detail:
          "A working database rather than a storage demo: durable writes, isolated concurrent readers, and its own SQL-style query path end to end.",
      },
    ],
    detail: {
      context: [
        "Most 'build a database' projects stop at the storage layer, where the interesting algorithms are well documented. The parts that make a database actually usable — transaction isolation and a query planner — are where the design decisions get uncomfortable.",
        "Time-series data narrows the problem usefully. Writes are overwhelmingly appends at the current timestamp, reads are usually range scans over a window, and old data is rarely mutated. That shape justifies an LSM-tree and makes time-based sharding the natural partitioning key.",
      ],
      contributions: [
        "Implemented an LSM-tree storage engine with background compaction, sized for append-heavy write patterns.",
        "Added a write-ahead log so acknowledged writes survive process death.",
        "Built MVCC snapshot isolation, letting readers see a consistent version without blocking concurrent writers.",
        "Wrote a custom query engine end to end — parser, planner, and executor.",
        "Partitioned data with time-based sharding to keep range scans local to the relevant shards.",
      ],
      results: [
        "The engine covers the full path from parsed query to durable, isolated storage — the layers that usually get stubbed out in a from-scratch database project.",
      ],
    },
    links: [
      { label: "Source on GitHub", href: "https://github.com/nikhil-ghind/clatterdb" },
    ],
  },
];

export function getWorkItem(slug: string): WorkItem | undefined {
  return selectedWork.find((c) => c.slug === slug);
}
