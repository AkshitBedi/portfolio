export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  codeBlock?: {
    label: string;
    content: string;
  };
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  relatedProjectSlug: string;
  relatedProjectTitle: string;
  sections: ArticleSection[];
}

export const writingArticles: Article[] = [
  {
    slug: "deterministic-adaptive-interview-engine",
    title: "Building a Deterministic Adaptive Interview Engine",
    summary:
      "How decoupling question selection, category coverage, and difficulty calibration from LLM calls makes an AI interview platform predictable, testable, and resilient to API outages.",
    publishedAt: "2026-10",
    readingTime: "6 min read",
    tags: ["Python", "FastAPI", "System Design", "Testing"],
    relatedProjectSlug: "ai-interview-simulator",
    relatedProjectTitle: "AI Interview Simulator",
    sections: [
      {
        heading: "1. Why Pure-Prompt Interview Loops Drift",
        paragraphs: [
          "When building the AI Interview Simulator, the simplest prototype asks an LLM to generate the next question, adjust difficulty, and score the previous answer inside one monolithic prompt. In practice, that pattern fails under engineering scrutiny: question difficulty oscillates unpredictably across turns, topics repeat without respecting domain coverage, and there is no clean way to write deterministic unit tests for interview progression.",
          "To make interview pacing reliable across all 17 build phases, I separated control flow from language generation. An explicit Python adaptive-strategy engine owns category coverage, real-time difficulty calibration, and topic-diversity scoring, while the Google Gemini API is scoped strictly to natural-language evaluation and contextual phrasing.",
        ],
      },
      {
        heading: "2. Explicit State Over Implicit Prompt History",
        paragraphs: [
          "Every interview session persists structured turn metadata in SQLite (WAL mode): active topic category, calibrated difficulty tier, historical coverage counts, and quantitative evaluation signals. Before requesting or selecting the next prompt, the deterministic engine computes candidate scores from explicit state rather than trusting an LLM's context window to remember what was already asked.",
        ],
        codeBlock: {
          label: "Control Flow: Deterministic Pacing + Bounded LLM Surface",
          content: `Turn Completed
  ├── Persist turn score + category in SQLite (WAL)
  ├── Adaptive Engine (Deterministic Python):
  │     ├── Check underrepresented categories
  │     ├── Calibrate difficulty tier from recent score delta
  │     └── Rank candidate topics via diversity penalty
  └── Evaluation / Phrasing Layer:
        ├── Primary: Google Gemini API (structured rubric)
        └── Fallback: Deterministic rubric evaluator on timeout / 429`,
        },
      },
      {
        heading: "3. Designing for Upstream LLM Unavailability",
        paragraphs: [
          "External LLM APIs experience transient latency spikes, rate limits, and regional outages. Because interview orchestration lives inside deterministic backend code rather than inside a prompt chain, adding a graceful fallback path required zero architectural rewrites.",
          "If a Gemini call times out or fails validation, the backend seamlessly routes the turn through deterministic fallback scoring and structured question templates. The candidate finishes their session without crashing, and the turn records whether evaluation came from Gemini or the deterministic fallback.",
        ],
      },
      {
        heading: "4. Regression Confidence at Scale",
        paragraphs: [
          "Decoupling pacing from the LLM transformed testing. Instead of mocking vague prose outputs for every test case, I could assert exact state transitions—verifying difficulty clamps, category rotation, fallback triggers, and session isolation across 548+ automated tests spanning 20 regression suites.",
        ],
      },
    ],
  },
  {
    slug: "fault-tolerant-iot-monitoring-systems",
    title: "Designing Fault-Tolerant IoT Monitoring Systems",
    summary:
      "Lessons from separating redundant multi-sensor hardware acquisition from data processing, REST/streaming APIs, and mobile clients in a 4-layer telemetry architecture.",
    publishedAt: "2025-11",
    readingTime: "5 min read",
    tags: ["Python", "IoT", "Layered Architecture", "REST APIs"],
    relatedProjectSlug: "iot-temperature-monitoring",
    relatedProjectTitle: "IoT-Based Temperature Monitoring System",
    sections: [
      {
        heading: "1. The Problem with Single-Sensor, Tightly Coupled Scripts",
        paragraphs: [
          "Early IoT prototypes often mix sensor polling, threshold checks, and HTTP response formatting inside one loop. When a single sensor probe drops out or returns noisy spikes, the entire pipeline either crashes or silently forwards bad readings straight to end users.",
          "While designing the IoT-Based Temperature Monitoring System across its full SDLC, I structured the codebase around two core principles: multi-sensor redundancy at the edge and strict 4-layer separation between acquisition and delivery.",
        ],
      },
      {
        heading: "2. The 4-Layer Telemetry Pipeline",
        paragraphs: [
          "Each layer has one clear responsibility and communicates through well-defined contracts. Hardware quirks stay isolated in Layer 1, failover and smoothing logic live in Layer 2, and client delivery stays clean in Layers 3 and 4.",
        ],
        codeBlock: {
          label: "4-Layer Separation of Concerns",
          content: `[Layer 1] Multi-Sensor Acquisition
            └── Redundant probes sample zone temperature; isolates hardware I/O
[Layer 2] Data Processing & Redundancy Layer (Python)
            └── Cross-checks probes, detects dropouts/outliers, selects valid reading
[Layer 3] REST / Real-Time Streaming API
            └── Exposes normalized telemetry & sensor health over stable contracts
[Layer 4] Customer-Facing Mobile Client
            └── Consumes live stream and historical readings without hardware coupling`,
        },
      },
      {
        heading: "3. Multi-Sensor Redundancy & Graceful Degradation",
        paragraphs: [
          "By capturing readings from redundant probes per monitored zone, the Python processing layer can compare active sensors in real time. If one probe stops reporting or deviates outside physical sanity bounds, the pipeline flags the fault state and continues streaming verified readings from the healthy backup probe.",
        ],
      },
      {
        heading: "4. Why Layer Isolation Pays Off During Maintenance",
        paragraphs: [
          "Because the mobile client only talks to the REST and streaming API contract, changing physical sensor hardware or adjusting failover thresholds in the Python processing layer requires zero client-side changes. Clear architectural boundaries turn fragile hardware scripts into maintainable software.",
        ],
      },
    ],
  },
  {
    slug: "privacy-conscious-speech-and-vision-pipeline",
    title:
      "Integrating Speech Recognition and Computer Vision into a Privacy-Conscious Application",
    summary:
      "Combining faster-whisper, OpenCV, and MediaPipe inside a FastAPI backend to compute speech and presence telemetry in memory without writing raw audio or video to disk.",
    publishedAt: "2026-11",
    readingTime: "5 min read",
    tags: ["faster-whisper", "OpenCV", "MediaPipe", "FastAPI", "Privacy"],
    relatedProjectSlug: "ai-interview-simulator",
    relatedProjectTitle: "AI Interview Simulator",
    sections: [
      {
        heading: "1. Quantifying Delivery Without Surveillance Storage",
        paragraphs: [
          "Mock interview platforms often ask candidates for microphone and camera permissions and then store entire WebM recordings in cloud object buckets. Beyond storage costs, retaining raw biometric audio and video introduces serious privacy risk for users.",
          "In the AI Interview Simulator, the goal was to provide actionable delivery telemetry—spoken transcript accuracy, cadence signals, and camera presence—while keeping zero raw audio or video bytes on disk after processing.",
        ],
      },
      {
        heading: "2. Ephemeral In-Memory Processing Pipeline",
        paragraphs: [
          "Incoming media payloads are handled through an ephemeral processing boundary inside the FastAPI service. Speech segments flow into faster-whisper for transcription and timing extraction, while sampled video frames pass through OpenCV and MediaPipe to measure head/gaze presence stability.",
        ],
        codeBlock: {
          label: "Privacy-First Telemetry Flow (Zero Raw Media Persistence)",
          content: `Client Media Frame / Audio Buffer
  ├── Speech Path: faster-whisper (in-memory)
  │     └── Extract transcript + speaking pace metrics ──▶ Discard audio buffer
  └── Vision Path: OpenCV + MediaPipe (in-memory)
        └── Extract face/gaze presence score ────────────▶ Discard frame buffer
  └── Persist to SQLite (WAL):
        └── Quantitative JSON telemetry only (0 bytes raw audio/video)`,
        },
      },
      {
        heading: "3. Protecting Session Boundaries with Auth & Storage Hygiene",
        paragraphs: [
          "Even derived telemetry is sensitive interview performance data. Access is guarded by self-managed authentication using bcrypt password hashing and signed HTTP-only cookies—enforcing strict ownership across both registered accounts and guest sessions.",
          "Derived metrics and transcripts are persisted in SQLite configured in WAL mode, allowing concurrent reads during dashboard updates without blocking writes, backed up via automated encrypted snapshots on the Azure host.",
        ],
      },
      {
        heading: "4. Practical Engineering Takeaway",
        paragraphs: [
          "Privacy-conscious AI engineering is primarily an architectural choice, not a policy paragraph. By extracting structured metrics at the boundary and discarding raw media buffers immediately, applications stay smaller, faster to back up, and respectful of user trust.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return writingArticles.find((article) => article.slug === slug);
}
