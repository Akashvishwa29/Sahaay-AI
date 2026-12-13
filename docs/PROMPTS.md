# Prompts & AI Contracts — Sahaay AI

## Design Principles

- **Strict JSON output** (`responseMimeType: "application/json"`) validated with Zod v4 before returning to the client.
- **Low temperature (`0.2`)** for consistent, calm emergency triage.
- **Epistemic separation:** Every analysis response separates `userClaims`, `observableEvidence`, and `aiInference`.
- **Untrusted data isolation:** User descriptions and locations are sanitized and wrapped inside `<untrusted_report_data>` XML delimiters with explicit anti-injection instructions.
- **Post-AI guardrails:** Even if Gemini outputs an unsafe urgency or invalid resource ID, `src/lib/safety.ts` deterministically overrides it.

## Configured Model

- Default: `gemini-3.5-flash-lite` (overridable via `GEMINI_MODEL` env var).
- Chosen because Google's API returned HTTP 404 deprecating `gemini-2.5-flash` for new keys during live testing.

## Fallback Mode

When `GEMINI_API_KEY` is absent or upstream requests fail after retry, Sahaay AI returns `analysisMode: "simulated_fallback"` with clearly labeled offline draft triage so emergency actions are never blocked.
