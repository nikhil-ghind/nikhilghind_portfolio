/**
 * ---------------------------------------------------------------------------
 * PROJECT CATALOGUE — curated from github.com/nikhil-ghind (77 public repos).
 *
 * Grouped by domain. Descriptions are condensed from each repo's own
 * description; every entry links to its source. Coursework, forks, and empty
 * repos are deliberately excluded.
 *
 * The four flagships (CloudPlay, BlitzQueue, Pythia, ClatterDB) live in
 * content/work.ts as full case studies and are cross-linked from here.
 * ---------------------------------------------------------------------------
 */

export type Project = {
  name: string;
  repo: string;
  language: string;
  blurb: string;
  tags: string[];
  /** Slug of the matching case study in content/work.ts, if any. */
  caseStudy?: string;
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
        caseStudy: "clatterdb",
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
        name: "mem-db",
        repo: "https://github.com/nikhil-ghind/mem-db",
        language: "Go",
        blurb:
          "In-memory database engine with a B+ tree index and concurrent read/write support.",
        tags: ["B+ tree", "Concurrency"],
      },
      {
        name: "btree_kv",
        repo: "https://github.com/nikhil-ghind/btree_kv",
        language: "C++17",
        blurb:
          "Disk-backed B-tree key-value store with an LRU buffer pool and per-page POSIX rwlocks.",
        tags: ["B-tree", "Buffer pool", "Concurrency"],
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
        caseStudy: "blitzqueue",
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
        name: "FeedAgg",
        repo: "https://github.com/nikhil-ghind/FeedAgg",
        language: "C++",
        blurb:
          "HFT market-data aggregator — AVX2 SIMD order-book processing over shared-memory IPC.",
        tags: ["AVX2 / SIMD", "Order book", "Shared memory"],
      },
      {
        name: "TickStream",
        repo: "https://github.com/nikhil-ghind/TickStream",
        language: "Rust",
        blurb:
          "Low-latency market-data streamer with a lock-free ring buffer over WebSocket, instrumented with Prometheus.",
        tags: ["Lock-free", "Ring buffer", "Prometheus"],
      },
      {
        name: "ProcSentinel",
        repo: "https://github.com/nikhil-ghind/ProcSentinel",
        language: "C",
        blurb:
          "Linux kernel module for syscall hooking via ftrace, surfacing events through procfs and a ring buffer.",
        tags: ["Kernel module", "ftrace", "Syscalls"],
      },
      {
        name: "MicroSched",
        repo: "https://github.com/nikhil-ghind/MicroSched",
        language: "C",
        blurb:
          "RTOS scheduler with preemption, context switching, and priority inheritance for embedded targets.",
        tags: ["RTOS", "Preemption", "Priority inheritance"],
      },
      {
        name: "HeapSmith",
        repo: "https://github.com/nikhil-ghind/HeapSmith",
        language: "C",
        blurb:
          "Thread-safe memory allocator — a malloc replacement, benchmarked against the system allocator.",
        tags: ["malloc", "Thread-safe", "Benchmarking"],
      },
      {
        name: "localshare",
        repo: "https://github.com/nikhil-ghind/localshare",
        language: "C++17",
        blurb:
          "Linux HTTP/1.1 file server using epoll, a thread pool, and zero-copy sendfile.",
        tags: ["epoll", "sendfile", "Thread pool"],
      },
      {
        name: "procsnap",
        repo: "https://github.com/nikhil-ghind/procsnap",
        language: "C++17",
        blurb:
          "Process resource monitor reading per-process CPU/memory/fd stats from /proc, with top-N output and threshold alerts.",
        tags: ["procfs", "Monitoring", "CLI"],
      },
      {
        name: "VehTelemetry",
        repo: "https://github.com/nikhil-ghind/VehTelemetry",
        language: "C++",
        blurb:
          "Vehicle telemetry pipeline — CAN bus and IMU/LiDAR sensor fusion into lock-free buffers, landing as Parquet for Databricks.",
        tags: ["CAN bus", "Sensor fusion", "Parquet"],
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
        caseStudy: "pythia",
      },
      {
        name: "sage",
        repo: "https://github.com/nikhil-ghind/sage",
        language: "Python",
        blurb:
          "Agentic RAG and semantic search — LangGraph router with self-reflection re-query, MCP tools, and LangFuse evaluation.",
        tags: ["LangGraph", "MCP", "FastAPI"],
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
      {
        name: "Chronos",
        repo: "https://github.com/nikhil-ghind/Chronos",
        language: "Python",
        blurb:
          "LLM load-testing and performance-profiling harness — Locust, py-spy, Prometheus, and Grafana dashboards.",
        tags: ["Load testing", "py-spy", "Grafana"],
      },
      {
        name: "llm_serve",
        repo: "https://github.com/nikhil-ghind/llm_serve",
        language: "Python",
        blurb: "LLM inference serving stack with batching and throughput instrumentation.",
        tags: ["Inference", "Serving"],
      },
      {
        name: "reward_lab",
        repo: "https://github.com/nikhil-ghind/reward_lab",
        language: "Python",
        blurb:
          "Full RLHF pipeline — preference data collection, reward model training, and PPO fine-tuning with KL penalties.",
        tags: ["RLHF", "PPO", "Reward model"],
      },
      {
        name: "experiment_vault",
        repo: "https://github.com/nikhil-ghind/experiment_vault",
        language: "Python",
        blurb:
          "MLflow experiment tracking with an automated retraining pipeline, PSI/KS drift detection, and FastAPI serving.",
        tags: ["MLflow", "Drift detection", "Retraining"],
      },
      {
        name: "gufi-animation",
        repo: "https://github.com/nikhil-ghind/gufi-animation",
        language: "HTML",
        blurb:
          "Animated walkthrough of a GUFI full scan — work units, per-thread queues, and work stealing. Companion to the NetApp indexer work.",
        tags: ["Visualisation", "Work stealing"],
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
        name: "ad_vision",
        repo: "https://github.com/nikhil-ghind/ad_vision",
        language: "Python",
        blurb:
          "Real-time programmatic advertising platform — TensorFlow brand-safety analysis, CTR-weighted second-price auction, Kafka streaming.",
        tags: ["RTB", "Auction", "Kafka", "TensorFlow"],
      },
      {
        name: "forecast_lab",
        repo: "https://github.com/nikhil-ghind/forecast_lab",
        language: "Python",
        blurb:
          "Time-series forecasting pipeline — Prophet + Auto-ARIMA ensemble with walk-forward backtesting on Databricks.",
        tags: ["Prophet", "ARIMA", "Backtesting"],
      },
      {
        name: "fraud_sentinel",
        repo: "https://github.com/nikhil-ghind/fraud_sentinel",
        language: "Python",
        blurb:
          "LSTM autoencoder anomaly detection for financial transactions, served behind FastAPI.",
        tags: ["Anomaly detection", "LSTM", "FastAPI"],
      },
      {
        name: "percept_stream",
        repo: "https://github.com/nikhil-ghind/percept_stream",
        language: "Python / C++",
        blurb:
          "DETR fine-tuning with ONNX INT8 quantization and a C++ OpenCV inference pipeline running at 30+ FPS.",
        tags: ["DETR", "ONNX", "Quantization"],
      },
      {
        name: "point_pilot",
        repo: "https://github.com/nikhil-ghind/point_pilot",
        language: "Python / C++",
        blurb:
          "PointPillars 3D object detection on KITTI with a C++ ONNX Runtime inference pipeline.",
        tags: ["3D detection", "LiDAR", "ONNX Runtime"],
      },
      {
        name: "vision_tune",
        repo: "https://github.com/nikhil-ghind/vision_tune",
        language: "Python",
        blurb:
          "CLIP and ViT fine-tuning with LoRA adapters, plus ablation studies across rank and target modules.",
        tags: ["CLIP", "LoRA", "PEFT"],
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
        caseStudy: "cloudplay",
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
        name: "go-screen-sharing",
        repo: "https://github.com/nikhil-ghind/go-screen-sharing",
        language: "TypeScript / Go",
        blurb: "WebRTC screen-sharing application with signaling in Go.",
        tags: ["WebRTC", "Streaming"],
      },
      {
        name: "Nidana",
        repo: "https://github.com/nikhil-ghind/Nidana",
        language: "CSS / Python",
        blurb:
          "Portal for early detection of genetic disorders using AI-assisted screening.",
        tags: ["Healthcare", "ML"],
      },
      {
        name: "JobApplicationTracker",
        repo: "https://github.com/nikhil-ghind/JobApplicationTracker",
        language: "TypeScript",
        blurb: "Web app for tracking job applications through their pipeline stages.",
        tags: ["Web app", "TypeScript"],
      },
    ],
  },
];

/** Flat list, handy for counts and sitemap generation. */
export const allProjects: Project[] = projectGroups.flatMap((g) => g.items);
