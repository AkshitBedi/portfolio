export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: "client" | "edge" | "service" | "data" | "ml";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "WS";
  path: string;
  summary: string;
  payload?: string;
}

export interface SchemaTable {
  name: string;
  columns: { name: string; type: string; notes?: string }[];
}

export interface DecisionTradeoff {
  decision: string;
  rationale: string;
  tradeoff: string;
}

export interface BackendQaItem {
  question: string;
  answer: string;
  tag: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  context: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "Systems & Full-Stack" | "Distributed Backend" | "AI / ML";
  featured: boolean;
  year: string;
  status: string;
  summary: string;
  problemStatement: string;
  /** Set to a live deployment URL when hosted; leave null to omit the Live Demo button cleanly. */
  liveUrl: string | null;
  githubUrl: string;
  tags: string[];
  highlights: string[];
  architecture: {
    summary: string;
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  stackBreakdown: {
    frontend: string[];
    backend: string[];
    database: string[];
    mlPipeline?: string[];
  };
  apiDesign: ApiEndpoint[];
  databaseSchema: SchemaTable[];
  engineeringDecisions: DecisionTradeoff[];
  backendDeepDive?: BackendQaItem[];
  testingStrategy: string[];
  metrics: ProjectMetric[];
}

export interface SkillGroup {
  category: "Software Engineering" | "AI / ML" | "Currently Learning";
  subtitle: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface DsaWriteup {
  title: string;
  topic: string;
  difficulty: "Medium" | "Hard";
  complexity: string;
  url: string;
}

export interface TimelineEntry {
  id: string;
  track: "education" | "leadership";
  period: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  track: "technical" | "extracurricular";
  year: string;
  title: string;
  context: string;
}

export interface ChangelogEntry {
  date: string;
  tag: "Architecture" | "Feature" | "ML" | "Infra";
  title: string;
  detail: string;
}

export const portfolioData = {
  profile: {
    name: "Akshit Bedi",
    wordmark: "AB.",
    rolePrimary: "Software Engineering",
    roleSecondary: "AI / ML Systems",
    institution: "Thapar Institute of Engineering & Technology (TIET)",
    institutionShort: "THAPAR INSTITUTE · ENC · 2028",
    degree: "B.E., Electronics & Computer Engineering · CGPA: 7.61/10",
    graduationYear: "2028",
    location: "Patiala, Punjab, India",
    availability: "OPEN TO SDE & AI/ML INTERNSHIPS",
    headline: "Building full-stack and AI products that ship.",
    intro:
      "Software Engineer working in Python, Java and C++: from REST APIs and database-backed services to LLM, speech and vision pipelines. Two production-deployed projects, 548+ automated tests.",
    email: "akshit2758@outlook.com",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://akshitbedi.dev",
    resumePath: "/resume.pdf",
    githubUsername: "AkshitBedi",
    links: {
      github: "https://github.com/AkshitBedi",
      linkedin: "https://linkedin.com/in/akshit-bedi-1007b023a",
      leetcode: "https://leetcode.com/u/akshitbedi/",
    },
    aboutParagraphs: [
      "I'm Akshit, an Electronics and Computer Engineering student at Thapar Institute of Engineering & Technology, focused on software engineering, backend development, and AI/ML systems.",
      "I enjoy solving engineering problems — whether that's designing efficient algorithms, building backend services, or exploring how machine learning can solve real-world challenges. I'm particularly interested in understanding how software systems work beneath the surface, not just making them work.",
      "Outside the classroom, I spend my time building projects, experimenting with technologies, and strengthening my computer science fundamentals. My goal is to become an engineer who can take an idea from concept to implementation and build systems that are reliable, useful, and thoughtfully designed.",
    ],
    aboutClosing: "Always curious. Always building.",
    aboutExtended:
      "Skills organized by demonstrated production and project experience versus technologies currently being expanded.",
  },

  projects: [
    {
      slug: "ai-interview-simulator",
      title: "AI Interview Simulator",
      tagline:
        "17-phase, production-deployed full-stack AI interview platform with adaptive questioning and multimodal telemetry.",
      category: "AI / ML",
      featured: true,
      year: "2026",
      status: "Live in Production (Azure)",
      summary:
        "Production-deployed full-stack AI mock interview platform combining a decoupled deterministic adaptive questioning engine, privacy-first speech and vision telemetry (faster-whisper, OpenCV, MediaPipe), and resilient Google Gemini evaluation backed by SQLite in WAL mode.",
      problemStatement:
        "Generic AI interview wrappers rely entirely on unpredictable LLM prompts, break when external APIs rate-limit or experience outages, and often persist sensitive candidate audio and video recordings on disk.",
      liveUrl: "https://interview-prep.dev/",
      // Swap in the exact repository URL if/when public
      githubUrl: "https://github.com/AkshitBedi",
      tags: [
        "Python",
        "FastAPI",
        "SQLite (WAL)",
        "JavaScript",
        "Google Gemini API",
        "faster-whisper",
        "OpenCV",
        "MediaPipe",
        "Microsoft Azure",
        "Nginx",
        "systemd",
      ],
      highlights: [
        "Decoupled deterministic adaptive-strategy engine (category coverage, difficulty calibration, topic-diversity scoring) from LLM evaluation",
        "Privacy-first multimodal telemetry computing speech and camera presence metrics without persisting raw audio/video",
        "Validated by 548+ automated tests across 20 regression suites and deployed on Azure Linux VM behind Nginx & systemd",
      ],
      architecture: {
        summary:
          "Browser client connects over HTTPS through an Nginx reverse proxy on an Azure Linux VM to a systemd-supervised FastAPI backend. The backend orchestrates a decoupled deterministic adaptive engine, an in-memory multimodal pipeline (faster-whisper, OpenCV, MediaPipe), and Google Gemini API evaluation with deterministic fallback, persisting state in WAL-mode SQLite with automated encrypted backups.",
        nodes: [
          {
            id: "client",
            label: "Web Client",
            sublabel: "JavaScript + HTML/CSS",
            layer: "client",
          },
          {
            id: "nginx",
            label: "Nginx Reverse Proxy",
            sublabel: "Azure Linux VM + TLS",
            layer: "edge",
          },
          {
            id: "fastapi",
            label: "FastAPI Backend",
            sublabel: "systemd + AuthN/AuthZ + Adaptive Engine",
            layer: "service",
          },
          {
            id: "multimodal",
            label: "Multimodal & Gemini",
            sublabel: "faster-whisper · OpenCV · MediaPipe · Fallback",
            layer: "ml",
          },
          {
            id: "sqlite",
            label: "SQLite (WAL)",
            sublabel: "Session State + Encrypted Backups",
            layer: "data",
          },
        ],
        edges: [
          { from: "client", to: "nginx", label: "HTTPS / Signed Cookies" },
          { from: "nginx", to: "fastapi", label: "Reverse Proxy" },
          { from: "fastapi", to: "multimodal", label: "In-Memory Telemetry & Eval" },
          { from: "fastapi", to: "sqlite", label: "WAL Read/Write + Backups" },
        ],
      },
      stackBreakdown: {
        frontend: ["JavaScript", "HTML/CSS", "Browser Media & Audio APIs"],
        backend: [
          "Python",
          "FastAPI",
          "Pydantic",
          "bcrypt + Signed HTTP-Only Cookies",
          "Microsoft Azure, Nginx & systemd",
        ],
        database: ["SQLite (WAL Mode)", "Automated Encrypted Backups"],
        mlPipeline: [
          "Google Gemini API (with Deterministic Fallback)",
          "faster-whisper Speech-to-Text",
          "OpenCV & MediaPipe Presence Telemetry",
          "Deterministic Adaptive-Strategy Engine",
        ],
      },
      apiDesign: [
        {
          method: "POST",
          path: "/api/auth/session",
          summary:
            "Authenticates user accounts (bcrypt) or provisions signed HTTP-only guest session ownership",
          payload: '{ "mode": "guest" | "account", "email": "candidate@example.com" }',
        },
        {
          method: "POST",
          path: "/api/interviews/next-question",
          summary:
            "Runs deterministic adaptive-strategy calibration (category coverage, difficulty, topic diversity) to select the next prompt",
        },
        {
          method: "POST",
          path: "/api/interviews/evaluate",
          summary:
            "Processes speech & vision metrics in-memory and returns Gemini-powered or deterministic fallback feedback",
        },
      ],
      databaseSchema: [
        {
          name: "users_and_sessions",
          columns: [
            { name: "id", type: "TEXT PK", notes: "Account or guest owner UUID" },
            { name: "email", type: "TEXT UNIQUE", notes: "Nullable for guest sessions" },
            { name: "password_hash", type: "TEXT", notes: "bcrypt salted digest" },
            { name: "is_guest", type: "INTEGER NOT NULL", notes: "Supports account and guest session ownership" },
          ],
        },
        {
          name: "interview_turns",
          columns: [
            { name: "id", type: "INTEGER PK" },
            { name: "session_id", type: "TEXT FK", notes: "References interview session" },
            { name: "category", type: "TEXT NOT NULL", notes: "Tracked by adaptive coverage engine" },
            { name: "difficulty", type: "INTEGER NOT NULL", notes: "Real-time calibrated level" },
            { name: "telemetry_json", type: "TEXT NOT NULL", notes: "Quantitative metrics only (no raw media)" },
            { name: "evaluation_source", type: "TEXT NOT NULL", notes: "gemini | deterministic_fallback" },
          ],
        },
      ],
      engineeringDecisions: [
        {
          decision:
            "Decoupled deterministic adaptive-strategy engine from LLM evaluation",
          rationale:
            "Separating category coverage, real-time difficulty calibration, and topic-diversity scoring into deterministic Python logic makes progression reproducible and directly unit-testable.",
          tradeoff:
            "Requires maintaining explicit calibration rules alongside prompt templates rather than delegating full interview pacing to the LLM.",
        },
        {
          decision: "Deterministic fallback logic for Gemini API outages",
          rationale:
            "Rate limits or upstream LLM downtime must never crash an active mock interview session in production.",
          tradeoff:
            "Fallback rubric feedback is heuristic and structured rather than conversational during upstream outages.",
        },
        {
          decision:
            "Privacy-first multimodal telemetry without persisting raw audio or video",
          rationale:
            "faster-whisper, OpenCV, and MediaPipe extract speech rate, filler/pause signals, and camera presence in memory, storing only quantitative metrics.",
          tradeoff:
            "Candidates cannot replay raw audio/video recordings afterward, trading media storage for strict user privacy and minimal disk footprint.",
        },
        {
          decision:
            "Self-managed auth with bcrypt and signed HTTP-only cookies for account and guest ownership",
          rationale:
            "Lets visitors start practicing immediately as guests while preserving clean session ownership and upgrade paths to full accounts without external auth vendor lock-in.",
          tradeoff:
            "Owned session lifecycle, CSRF/cookie hygiene, and password hashing maintenance directly in the FastAPI service.",
        },
      ],
      backendDeepDive: [
        {
          tag: "Deterministic Control",
          question: "Why a deterministic engine instead of relying entirely on an LLM?",
          answer:
            "Question selection—covering category coverage, real-time difficulty calibration, and topic-diversity scoring—is decoupled from LLM evaluation so interview pacing is reproducible, unit-testable, and immune to prompt drift.",
        },
        {
          tag: "Concurrency & Isolation",
          question: "How are concurrent interview sessions handled?",
          answer:
            "FastAPI handles requests asynchronously behind an Nginx reverse proxy on an Azure Linux VM supervised by systemd, paired with isolated per-session state for both authenticated accounts and guest sessions.",
        },
        {
          tag: "Fault Tolerance",
          question: "How does the system behave when Gemini is unavailable?",
          answer:
            "Deterministic fallback logic automatically takes over evaluation and flow control so active interviews never crash during Gemini API outages or rate limits.",
        },
        {
          tag: "AuthN / AuthZ",
          question: "How is authentication secured?",
          answer:
            "Self-managed authentication uses bcrypt password hashing and signed HTTP-only cookies, enforcing strict account and guest session ownership boundaries on every protected endpoint.",
        },
        {
          tag: "Persistence",
          question: "What does SQLite WAL achieve in this application?",
          answer:
            "Write-Ahead Logging (WAL) allows concurrent readers alongside writes without locking out active interview sessions, paired with automated encrypted backups.",
        },
        {
          tag: "Performance & Verification",
          question: "What are the system's performance characteristics?",
          answer:
            "Zero-latency deterministic question routing (no LLM round-trip required for pacing), zero raw audio/video disk I/O (privacy-first telemetry discards raw media after scoring), and stability verified by 548+ automated tests across 20 regression suites.",
        },
      ],
      testingStrategy: [
        "548+ automated tests spanning 20 regression suites covering adaptive engine calibration, fallback behavior, auth ownership, and API contracts",
        "Production deployment verification on Azure Linux VM behind Nginx reverse proxy with systemd auto-restart and encrypted SQLite WAL backups",
      ],
      metrics: [
        {
          label: "Automated Tests",
          value: "548+",
          context: "Across 20 regression & integration suites",
        },
        {
          label: "Build Scope",
          value: "17 Phases",
          context: "End-to-end architecture to Azure production",
        },
        {
          label: "Raw Media Stored",
          value: "0 Bytes",
          context: "In-memory speech & vision telemetry only",
        },
      ],
    },
    {
      slug: "nexus-crimenet-2",
      title: "Nexus-CrimeNet 2.0 — Investigation Network Platform",
      tagline:
        "Modular-monolith investigative network platform linking cases, phone numbers, UPI accounts, and vehicles with NetworkX heuristic path scoring, SHA-256 audit chains, and a React/TypeScript Cytoscape.js workspace.",
      category: "Systems & Full-Stack",
      featured: true,
      year: "2026",
      status: "Live Deployment (Vercel + Docker)",
      summary:
        "Modular-monolith platform linking cases, phone numbers, UPI accounts, and vehicles into an investigative graph, ranking connection paths with deterministic, evidence-based heuristic scoring (NetworkX) rendered in a React/TypeScript/Cytoscape.js workspace on synthetic data.",
      problemStatement:
        "Investigative records span disconnected identifiers—cases, phone numbers, UPI accounts, and vehicles—requiring deterministic path discovery, strict relational integrity, tamper-evident audit logging, and hardened authentication across concurrent investigator sessions.",
      liveUrl: "https://nexus-crimenet.vercel.app/",
      githubUrl: "https://github.com/AkshitBedi/Nexus-Crimenet",
      tags: [
        "Python",
        "FastAPI",
        "PostgreSQL 16",
        "SQLAlchemy 2",
        "Alembic",
        "NetworkX",
        "React",
        "TypeScript",
        "Cytoscape.js",
        "Docker",
        "Vercel",
      ],
      highlights: [
        "Modular-monolith FastAPI + NetworkX graph engine linking cases, phone numbers, UPI accounts, and vehicles with deterministic heuristic path scoring",
        "PostgreSQL 16 schema via SQLAlchemy 2 & Alembic with composite foreign keys, check constraints, and a SHA-256 hash-chain audit trail serialized with PostgreSQL advisory locks",
        "Hardened with JWT auth, Argon2id password hashing, login rate limiting, startup secret validation, health/readiness probes, Docker Compose, pytest, and ruff",
      ],
      architecture: {
        summary:
          "A React/TypeScript/Cytoscape.js graph workspace communicates over REST with a modular-monolith FastAPI backend protected by JWT authentication, Argon2id hashing, and login rate limiting. NetworkX ranks multi-hop connection paths with deterministic evidence-based heuristic scoring, while PostgreSQL 16 (SQLAlchemy 2 + Alembic) enforces composite foreign keys, check constraints, and a SHA-256 hash-chain audit trail serialized via PostgreSQL advisory locks.",
        nodes: [
          {
            id: "frontend",
            label: "React + TypeScript UI",
            sublabel: "Cytoscape.js Graph Workspace (Vercel)",
            layer: "client",
          },
          {
            id: "api",
            label: "FastAPI Modular Monolith",
            sublabel: "JWT · Argon2id · Rate Limiter · /health",
            layer: "edge",
          },
          {
            id: "domain",
            label: "NetworkX Graph Engine",
            sublabel: "Deterministic Evidence-Based Path Scoring",
            layer: "service",
          },
          {
            id: "postgres",
            label: "PostgreSQL 16 + Alembic",
            sublabel: "SQLAlchemy 2 · SHA-256 Chain + Advisory Locks",
            layer: "data",
          },
          {
            id: "ci",
            label: "Docker Compose & QA",
            sublabel: "pytest (PG Suite) · ruff · TS Build",
            layer: "ml",
          },
        ],
        edges: [
          { from: "frontend", to: "api", label: "JWT + Rate-Limited REST" },
          { from: "api", to: "domain", label: "NetworkX Path Ranking" },
          { from: "api", to: "postgres", label: "SQLAlchemy 2 + Advisory Locks" },
          { from: "postgres", to: "ci", label: "Isolated PG pytest Suite" },
        ],
      },
      stackBreakdown: {
        frontend: [
          "React & TypeScript",
          "Cytoscape.js Interactive Graph Workspace",
          "Synthetic Investigative Dataset Exploration",
          "Vercel Deployment",
        ],
        backend: [
          "Python & FastAPI (Modular Monolith)",
          "NetworkX Deterministic Heuristic Path Scoring",
          "JWT Authentication & Argon2id Password Hashing",
          "Login Rate Limiter & Startup Secret Validation",
          "Health & Readiness Endpoints",
        ],
        database: [
          "PostgreSQL 16",
          "SQLAlchemy 2 & Alembic Migrations",
          "Composite Foreign Keys & Check Constraints",
          "SHA-256 Hash-Chain Audit Trail + Advisory Locks",
        ],
        mlPipeline: [
          "NetworkX Graph Construction (Cases, Phones, UPI, Vehicles)",
          "Deterministic Evidence-Based Heuristic Path Scoring",
          "Containerized Docker Compose + Isolated PG pytest Suite",
        ],
      },
      apiDesign: [
        {
          method: "POST",
          path: "/api/v1/auth/login",
          summary:
            "Rate-limited authentication verifying Argon2id password hashes and issuing signed JWT tokens",
        },
        {
          method: "GET",
          path: "/api/v1/graph/:caseId/paths",
          summary:
            "Builds NetworkX graph over cases, phone numbers, UPI accounts, and vehicles and ranks connection paths with deterministic heuristic scoring",
        },
        {
          method: "POST",
          path: "/api/v1/cases/:caseId/audit",
          summary:
            "Appends a tamper-evident entry to the SHA-256 hash-chain audit trail serialized under PostgreSQL advisory locks",
        },
        {
          method: "GET",
          path: "/health & /ready",
          summary:
            "Exposes liveness and PostgreSQL dependency readiness probes validated on startup",
        },
      ],
      databaseSchema: [
        {
          name: "case_entities_and_links",
          columns: [
            { name: "case_id", type: "uuid PK / FK", notes: "Composite FK isolation boundary" },
            { name: "entity_type", type: "text NOT NULL", notes: "CHECK (case | phone | upi | vehicle)" },
            { name: "identifier", type: "text NOT NULL", notes: "Normalized synthetic entity key" },
            { name: "evidence_weight", type: "real NOT NULL", notes: "Feeds deterministic NetworkX scoring" },
          ],
        },
        {
          name: "audit_hash_chain",
          columns: [
            { name: "id", type: "bigserial PK" },
            { name: "case_id", type: "uuid FK", notes: "Composite foreign key constraint" },
            { name: "prev_hash", type: "char(64) NOT NULL", notes: "Serialized via pg_advisory_xact_lock" },
            { name: "entry_hash", type: "char(64) NOT NULL", notes: "SHA-256 digest of payload + prev_hash" },
          ],
        },
      ],
      engineeringDecisions: [
        {
          decision:
            "Modular-monolith FastAPI + NetworkX architecture over premature microservices",
          rationale:
            "Linking cases, phone numbers, UPI accounts, and vehicles inside one modular codebase avoids distributed transaction overhead while keeping graph scoring deterministic and easy to test.",
          tradeoff:
            "Graph computation scales with single-node memory before requiring an external graph store for massive datasets.",
        },
        {
          decision:
            "PostgreSQL advisory locks to serialize SHA-256 hash-chain audit writes",
          rationale:
            "Concurrent requests appending to the same audit chain without serialization would fork `prev_hash` pointers and break hash-chain verification.",
          tradeoff:
            "Serializes concurrent audit commits per chain lock scope while preserving high read concurrency across graph queries.",
        },
      ],
      backendDeepDive: [
        {
          tag: "Graph Architecture",
          question: "How does the platform model and score investigative connections?",
          answer:
            "Built as a modular-monolith platform linking cases, phone numbers, UPI accounts, and vehicles into a graph, ranking connection paths with deterministic, evidence-based heuristic scoring (NetworkX) rendered in a React/TypeScript/Cytoscape.js workspace on synthetic data.",
        },
        {
          tag: "PostgreSQL Integrity & Audit",
          question: "How are relational integrity and tamper-evident auditability enforced?",
          answer:
            "PostgreSQL 16 schema managed with SQLAlchemy 2 and Alembic migrations using composite foreign keys, check constraints, and a SHA-256 hash-chain audit trail backed by PostgreSQL advisory locks to serialize concurrent writes.",
        },
        {
          tag: "API Security & Ops",
          question: "How are authentication, secrets, and operational readiness handled?",
          answer:
            "API security combines JWT authentication, Argon2id password hashing, a login rate limiter, startup validation of production secrets, and dedicated health and readiness endpoints.",
        },
        {
          tag: "Testing & Delivery",
          question: "How is quality verified before deployment?",
          answer:
            "Containerized with Docker Compose and deployed on Vercel, verified by pytest against an isolated PostgreSQL integration suite, ruff linting, and frontend lint, typecheck, and build checks.",
        },
      ],
      testingStrategy: [
        "pytest suite running against an isolated PostgreSQL 16 integration database verifying Alembic migrations, composite constraints, and advisory-locked SHA-256 audit chains",
        "Backend ruff lint checks paired with frontend lint, TypeScript typecheck, and Vite/Vercel production build verification",
        "Containerized local parity via Docker Compose",
      ],
      metrics: [
        {
          label: "Audit Integrity",
          value: "SHA-256 Chain",
          context: "Serialized via PostgreSQL advisory locks",
        },
        {
          label: "Auth & Hardening",
          value: "JWT + Argon2id",
          context: "Login rate limiter & startup secret validation",
        },
        {
          label: "Verification",
          value: "pytest + ruff",
          context: "Isolated PostgreSQL suite, Docker Compose & TS build",
        },
      ],
    },
    {
      slug: "iot-temperature-monitoring",
      title: "IoT-Based Temperature Monitoring System",
      tagline:
        "Fault-tolerant, multi-sensor real-time data acquisition and streaming system with mobile client integration.",
      category: "Systems & Full-Stack",
      featured: true,
      year: "2025",
      status: "Completed",
      summary:
        "Layered multi-sensor IoT temperature acquisition and real-time streaming platform engineered across the full SDLC—isolating redundant hardware sampling from REST/streaming APIs and a customer-facing mobile application.",
      problemStatement:
        "Single-sensor monitoring setups fail silently during hardware faults and often tightly couple low-level sensor polling to client delivery, causing brittle pipelines and dropped telemetry.",
      liveUrl: null,
      githubUrl: "https://github.com/AkshitBedi",
      tags: [
        "Python",
        "Layered Architecture",
        "REST / IoT Protocols",
        "Real-Time Streaming",
        "Mobile Integration",
      ],
      highlights: [
        "Multi-sensor redundancy logic preventing silent monitoring blind spots when an individual sensor drifts or drops",
        "Strict 4-layer separation isolating hardware acquisition, processing, API delivery, and mobile consumption",
        "Owned full SDLC from requirements gathering and API contract design to implementation and deployment",
      ],
      architecture: {
        summary:
          "A 4-layer pipeline decouples physical telemetry from client applications: redundant sensor nodes feed a Python data processing layer that validates and smooths readings, exposing real-time streaming and REST endpoints to a customer-facing mobile app.",
        nodes: [
          {
            id: "sensors",
            label: "Multi-Sensor Acquisition",
            sublabel: "Redundant Sensor Array",
            layer: "client",
          },
          {
            id: "processor",
            label: "Data Processing Layer",
            sublabel: "Python Validation & Failover",
            layer: "service",
          },
          {
            id: "api",
            label: "REST / Streaming API",
            sublabel: "IoT Protocol & Live Feed",
            layer: "edge",
          },
          {
            id: "mobile",
            label: "Mobile Client App",
            sublabel: "Customer-Facing Telemetry UI",
            layer: "data",
          },
        ],
        edges: [
          { from: "sensors", to: "processor", label: "Redundant Readings" },
          { from: "processor", to: "api", label: "Normalized Telemetry" },
          { from: "api", to: "mobile", label: "REST + Real-Time Stream" },
        ],
      },
      stackBreakdown: {
        frontend: ["Customer-Facing Mobile Client", "Live Telemetry & Alert Views"],
        backend: [
          "Python",
          "4-Layer Processing & Failover Pipeline",
          "REST & Real-Time Streaming APIs",
        ],
        database: ["Structured Time-Stamped Sensor Logs", "Sensor Health & Redundancy State"],
      },
      apiDesign: [
        {
          method: "POST",
          path: "/api/telemetry/ingest",
          summary:
            "Ingests multi-sensor temperature frames and evaluates redundancy/health thresholds",
          payload: '{ "nodeId": "zone-a", "readings": [{ "sensorId": "s1", "tempC": 24.6 }] }',
        },
        {
          method: "GET",
          path: "/api/telemetry/stream",
          summary:
            "Streams validated, fault-tolerant temperature updates to the mobile client",
        },
      ],
      databaseSchema: [
        {
          name: "temperature_readings",
          columns: [
            { name: "id", type: "INTEGER PK" },
            { name: "node_id", type: "TEXT NOT NULL", notes: "Monitored zone identifier" },
            { name: "sensor_id", type: "TEXT NOT NULL", notes: "Primary or redundant sensor source" },
            { name: "celsius", type: "REAL NOT NULL", notes: "Validated temperature value" },
            { name: "recorded_at", type: "TEXT NOT NULL", notes: "ISO-8601 UTC timestamp" },
          ],
        },
      ],
      engineeringDecisions: [
        {
          decision:
            "4-layer architecture isolating hardware acquisition from API delivery",
          rationale:
            "Decoupling sensor polling and redundancy failover from the REST/streaming layer allows hardware protocols or mobile client contracts to evolve independently.",
          tradeoff:
            "Introduces explicit layer boundaries and serialization steps compared to a monolithic polling-and-serving script.",
        },
        {
          decision: "Multi-sensor redundancy over single-probe sampling",
          rationale:
            "Cross-checking multiple probes detects disconnected or drifting sensors immediately instead of propagating silent false readings to users.",
          tradeoff:
            "Requires additional sensor calibration and reconciliation logic in the processing layer.",
        },
      ],
      testingStrategy: [
        "End-to-end validation of sensor failover behavior under simulated single-sensor disconnection",
        "API contract verification between the Python streaming layer and mobile client integration",
      ],
      metrics: [
        {
          label: "Architecture",
          value: "4 Layers",
          context: "Acquisition, processing, API, and mobile UI",
        },
        {
          label: "Fault Model",
          value: "Multi-Sensor",
          context: "Redundant acquisition against single-probe failure",
        },
      ],
    },
  ] as Project[],

  skillGroups: [
    {
      category: "Software Engineering",
      subtitle:
        "Demonstrated across full-stack web apps, REST APIs, PostgreSQL/SQLite persistence, testing, and CI/CD deployments",
      skills: [
        {
          name: "Languages: Java, Python, C++, C, TypeScript, JavaScript, SQL, HTML/CSS",
          context:
            "Backend services, typed React frontends, embedded C firmware, and relational queries",
        },
        {
          name: "Backend & Frontend: FastAPI, Flask, React, Cytoscape.js, REST APIs, Pydantic, NetworkX",
          context:
            "Modular-monolith APIs, graph scoring engines, interactive workspaces, and Tailwind CSS",
        },
        {
          name: "Databases & Security: PostgreSQL 16, SQLAlchemy 2, Alembic, SQLite (WAL), JWT, Argon2id, bcrypt",
          context:
            "Composite FK constraints, SHA-256 audit chains with advisory locks, rate limiting, and signed HTTP-only cookies",
        },
        {
          name: "Cloud, Containers & Hosting: Docker, Docker Compose, Microsoft Azure, Vercel, Nginx, systemd, Linux CLI",
          context:
            "Containerized Compose stacks, Azure VM production hosting, Vercel deployments, and reverse proxying",
        },
        {
          name: "Testing & Tooling: pytest, ruff, Postman, Git, GitHub",
          context:
            "548+ regression tests, isolated PostgreSQL integration suites, linting, and full SDLC delivery",
        },
      ],
    },
    {
      category: "AI / ML",
      subtitle:
        "Demonstrated in production LLM orchestration, speech analytics, computer vision, and entity/graph intelligence",
      skills: [
        {
          name: "Google Gemini API & LLM Integration",
          context:
            "Structured evaluation pipelines paired with deterministic fallback logic",
        },
        {
          name: "Prompt Engineering & NLP",
          context:
            "Rubric-grounded scoring, adaptive question generation, and response parsing",
        },
        {
          name: "Speech-to-Text (faster-whisper) & Speech Analytics",
          context:
            "In-memory transcription and quantitative cadence/fluency telemetry",
        },
        {
          name: "Computer Vision (OpenCV, MediaPipe)",
          context:
            "Privacy-preserving camera presence and engagement signal extraction",
        },
      ],
    },
    {
      category: "Currently Learning",
      subtitle: "Expanding foundational cloud and distributed systems depth",
      skills: [
        {
          name: "AWS (basics)",
          context: "Cloud infrastructure fundamentals, compute, and managed storage",
        },
        {
          name: "Distributed Systems & Concurrency",
          context: "Fault-tolerant state replication, consensus, and concurrent backend design",
        },
      ],
    },
  ] as SkillGroup[],

  dsa: {
    platform: "LeetCode",
    handle: "akshitbedi",
    profileUrl: "https://leetcode.com/u/akshitbedi/",
    problemsSolved: "100+",
    contestRating: null as string | null,
    streakNote: "Solved in C++ and Python with focus on clean asymptotic complexity.",
    strongestTopics: [
      "Arrays & Strings",
      "Trees & Graphs",
      "Dynamic Programming",
      "Sliding Window",
      "Two Pointers",
    ],
    writeups: [] as DsaWriteup[],
  },

  timeline: [
    {
      id: "tiet-enc",
      track: "education",
      period: "2024 — Expected 2028",
      title: "B.E., Electronics & Computer Engineering",
      organization: "Thapar Institute of Engineering & Technology (TIET)",
      location: "Patiala, India",
      summary:
        "Undergraduate engineering program combining core computer science, data structures & algorithms, databases, and embedded systems. CGPA: 7.61/10.",
      highlights: [
        "Core focus on backend engineering, operating systems, computer networks, and AI/ML systems",
      ],
    },
    {
      id: "iit-ropar-trainee",
      track: "education",
      period: "Summer 2025",
      title: "Software & Systems Trainee, Awadh Lab, IIT Ropar",
      organization: "Indian Institute of Technology (IIT) Ropar",
      location: "Rupnagar, India",
      summary:
        "Developed embedded C firmware for Nordic nRF52 sensor nodes and a BLE interface to a mobile app, enabling wireless sensor data transfer for the lab's research setup.",
      highlights: [
        "Wrote embedded C firmware for Nordic nRF52 SoCs and implemented BLE communication stacks",
        "Validated wireless sensor data transfer end-to-end with the companion mobile app",
      ],
    },
    {
      id: "dav-brs-nagar",
      track: "education",
      period: "2022 — 2024",
      title: "Senior Secondary & Secondary Education (CBSE)",
      organization: "DAV BRS Nagar School",
      location: "Ludhiana, India",
      summary:
        "Completed CBSE board examinations with strong foundations in mathematics and science.",
      highlights: ["Class XII: 81% (2024) · Class X: 95.8% (2022)"],
    },
    {
      id: "thapar-fitness-club",
      track: "leadership",
      period: "July 2026 – Present",
      title: "Head of Management Team",
      organization: "Thapar Fitness Club, TIET",
      location: "Patiala, India",
      summary:
        "Lead management team within the executive body; organized Urja (flagship sports fest), handling end-to-end logistics, scheduling, and stakeholder coordination.",
      highlights: [
        "Directed multi-team event logistics, scheduling timelines, and cross-stakeholder execution for Urja",
      ],
    },
    {
      id: "iete-student-chapter",
      track: "leadership",
      period: "2025–2026",
      title: "Executive Member",
      organization: "IETE Student Chapter, TIET",
      location: "Patiala, India",
      summary:
        "Organized technical workshops on electronics and embedded systems; coordinated cross-team technical projects across student cohorts.",
      highlights: [
        "Facilitated hands-on embedded & electronics sessions and technical project coordination",
      ],
    },
    {
      id: "prithvi-hall-proctor",
      track: "leadership",
      period: "January 2026 – June 2026",
      title: "Hostel Proctor / Representative",
      organization: "Prithvi Hall (Hostel C), TIET",
      location: "Patiala, India",
      summary:
        "Primary liaison between 350+ residents and hostel administration; coordinated inter-hostel sports fixtures and resolved operational issues.",
      highlights: [
        "Primary liaison between 350+ residents and hostel administration; coordinated inter-hostel sports fixtures and resolved operational issues",
      ],
    },
  ] as TimelineEntry[],

  achievements: [
    {
      id: "tech-sih",
      track: "technical",
      year: "2026",
      title: "SIH National Hackathon 2026",
      context:
        "Competed in Smart India Hackathon 2026 problem-solving and engineering track.",
    },
    {
      id: "tech-1",
      track: "technical",
      year: "2025–2026",
      title: "Solved 100+ Data Structures & Algorithms problems on LeetCode",
      context:
        "Consistent problem solving in C++ and Python across Arrays, Trees, Graphs, Dynamic Programming, and Sliding Window.",
    },
    {
      id: "tech-2",
      track: "technical",
      year: "High School",
      title: "Qualified IOQM (Indian Olympiad Qualifier in Mathematics), Level 1",
      context:
        "Selected through the national mathematics olympiad qualification stage.",
    },
    {
      id: "extra-enactus",
      track: "extracurricular",
      year: "2026",
      title: "Enactus Case Competition 2026 — Finalist (College Level)",
      context:
        "Reached the college-level finals presenting structured impact and execution strategy.",
    },
    {
      id: "extra-tata",
      track: "extracurricular",
      year: "Competition",
      title: "Tata Imagination Challenge — 3rd Round",
      context:
        "Advanced to the 3rd round of the national innovation and case challenge.",
    },
    {
      id: "extra-1",
      track: "extracurricular",
      year: "Athletics",
      title: "State-level competitive swimmer and athletics player",
      context:
        "Competed at state-level swimming and track/athletics meets alongside academics.",
    },
  ] as AchievementItem[],

  changelog: [
    {
      date: "2026",
      tag: "Architecture",
      title:
        "Shipped Nexus-CrimeNet 2.0 investigation network platform (nexus-crimenet.vercel.app)",
      detail:
        "Modular-monolith FastAPI + NetworkX + PostgreSQL 16 + SQLAlchemy 2 + Alembic + React/TypeScript/Cytoscape.js platform with JWT, Argon2id, SHA-256 advisory-locked audit chains, Docker Compose, and isolated PostgreSQL pytest suite.",
    },
    {
      date: "2026",
      tag: "Architecture",
      title:
        "Shipped 17-phase AI Interview Simulator to production on Azure (interview-prep.dev) with 548+ automated tests",
      detail:
        "Deployed FastAPI + Nginx + systemd + SQLite WAL stack with decoupled adaptive questioning, Gemini fallback, and in-memory speech/vision telemetry.",
    },
    {
      date: "2026",
      tag: "Feature",
      title:
        "Launched editorial developer portfolio with live GitHub REST integration and architecture case studies",
      detail:
        "Built with Next.js App Router, TypeScript, Tailwind CSS, Zod/Resend contact delivery, and deep-dive system diagrams.",
    },
    {
      date: "2025",
      tag: "Infra",
      title:
        "Completed IIT Ropar Summer 2025 Software & Systems training (C firmware & BLE stacks on Nordic nRF52)",
      detail:
        "Implemented low-level C firmware, BLE communication stacks, and end-to-end sensor pipeline validation.",
    },
  ] as ChangelogEntry[],
};

export function getProjectBySlug(slug: string): Project | undefined {
  return portfolioData.projects.find((p) => p.slug === slug);
}
