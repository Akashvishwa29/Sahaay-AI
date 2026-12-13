# Architecture Decision Records (ADRs)

## ADR-001: Next.js Standalone Output + Multi-Stage Dockerfile
- **Decision:** Configure `output: "standalone"` in `next.config.ts` with a Node 22 Alpine `Dockerfile` listening on `0.0.0.0:8080`.
- **Why:** Keeps container images small and ready for Google Cloud Run with zero external database dependencies.

## ADR-002: `gemini-3.5-flash-lite` via `GEMINI_MODEL` Env Var
- **Decision:** Default to `gemini-3.5-flash-lite`, configurable via `process.env.GEMINI_MODEL`.
- **Why:** Live API verification confirmed `gemini-2.5-flash` is no longer available for new keys (`HTTP 404`).

## ADR-003: Deterministic Safety Layer Outside AI Prompts
- **Decision:** Enforce urgency floors, verified resource IDs, and Fusion disclaimers in `src/lib/safety.ts`.
- **Why:** Prompts alone cannot guarantee safety under adversarial or low-confidence model outputs.

## ADR-004: Client-Side `localStorage` Persistence for Prototype
- **Decision:** Store incident records locally in browser `localStorage` seeded with explicitly labeled simulated demo records.
- **Why:** Eliminates login friction during emergencies and hackathon evaluation while avoiding premature paid database setup.

## ADR-005: Lightweight SVG Visualizations Over Heavy 3D Libraries
- **Decision:** Build the hero radar, metro incident map, and Incident Fusion graph using native responsive SVG + lightweight CSS animations.
- **Why:** Zero bundle bloat, crisp Retina scaling, keyboard accessibility, and instant rendering under stressful mobile network conditions.
