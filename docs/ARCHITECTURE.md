# Architecture — Sahaay AI

## System Overview

Sahaay AI uses a clean layered architecture built on Next.js 16 (App Router, standalone output):

- **Presentation Layer (`src/app/`, `src/components/`)**: Editorial landing page, `232px` collapsible command center shell, multimodal intake form with Web Audio waveform, evidence-separated intelligence reports, and interactive Incident Fusion SVG graph.
- **API Boundary (`src/app/api/`)**: Stateless route handlers applying sliding-window rate limiting, Zod request validation, media MIME/size checks, and centralized sanitized error logging.
- **Domain & Safety Layer (`src/lib/safety.ts`, `src/lib/security.ts`, `src/lib/resources.ts`)**: Deterministic safety invariants enforced *outside* AI prompts (urgency floors, verified resource ID filtering, correlation disclaimers, prompt-injection sanitization, secret redaction).
- **AI Provider Layer (`src/lib/gemini.ts`)**: Google Gemini REST integration (`gemini-3.5-flash-lite`, configurable via `GEMINI_MODEL`), `AbortController` timeouts (15s), bounded 503/429 retries, strict Zod output validation, and clearly labeled deterministic offline fallback.
- **Client Persistence (`src/lib/store.ts`)**: `localStorage`-backed incident store seeded with explicitly labeled simulated demo records (`src/lib/seed-data.ts`).

## Data Flow

```mermaid
flowchart TD
  U["Reporter / Dispatcher Browser"] --> RP["/report Intake"]
  U --> FS["/fusion SVG Graph"]
  U --> DB["/dashboard Map & Feed"]
  RP -->|"POST /api/analyze"| SEC["Security Layer\n(Rate Limit, MIME/Size, Zod)"]
  FS -->|"POST /api/fusion"| SEC
  SEC --> SAN["Sanitizer\n(Untrusted XML Delimiters)"]
  SAN --> GM["Gemini Provider\n(15s Timeout, Retry)"]
  GM --> ZOD["Zod Output Schema"]
  GM -.->|"Fallback on failure / no key"| FB["Deterministic Fallback"]
  ZOD --> SAF["Deterministic Safety Guardrails\n(Urgency Floor, Verified Resources)"]
  FB --> SAF
  SAF --> UI["Structured Report / Fusion UI"]
  UI --> LS[("localStorage")]
```

## File Responsibilities

| Path | Responsibility |
| :--- | :--- |
| `src/lib/types.ts` | Shared strict TypeScript domain types |
| `src/lib/resources.ts` | Officially verified Indian emergency helplines |
| `src/lib/security.ts` | Prompt-injection sanitizer, MIME/size validation, rate limiter, safe logger |
| `src/lib/safety.ts` | Deterministic safety guardrails outside AI prompts |
| `src/lib/gemini.ts` | Gemini API client, Zod contracts, deterministic fallbacks |
| `src/lib/store.ts` | Client-side `localStorage` persistence & helpers |
| `src/lib/seed-data.ts` | Clearly labeled simulated baseline incidents |
| `src/app/api/analyze/route.ts` | Multimodal triage API endpoint |
| `src/app/api/fusion/route.ts` | Multi-report semantic comparison API endpoint |
| `src/app/api/status/route.ts` | Safe engine status endpoint (never leaks key) |
