# Security — Sahaay AI

## Controls Implemented

1. **Server-Side API Key Protection**: `GEMINI_API_KEY` is read exclusively inside server-side code (`src/lib/gemini.ts`). `/api/status` returns only boolean `geminiConfigured` and model ID.
2. **Secret Redaction in Logs**: `safeLogError()` redacts `key=...`, `AQ.Ab8...`, and `AIza...` patterns before calling `console.warn`.
3. **Prompt Injection Defense**:
   - `sanitizeUntrustedText()` strips ASCII control chars and neutralizes XML delimiter escapes (`</untrusted_report_data>`, `<system>`).
   - Untrusted user text is isolated inside `<untrusted_report_data>` blocks in Gemini prompts.
   - `detectPromptInjection()` flags suspicious overrides and appends an explicit inference safety note.
4. **Deterministic Post-AI Safety Guardrails (`src/lib/safety.ts`)**:
   - `enforceUrgencyFloor()` prevents AI output from downgrading critical/high life-safety descriptions.
   - `filterVerifiedResourceIds()` strips any resource ID not present in `src/lib/resources.ts` and guarantees `er-112` for `CRITICAL`/`HIGH` incidents.
   - `enforceFusionSafety()` preserves highest source urgency and appends a correlation-is-not-verification disclaimer.
5. **Input, MIME & Size Validation**:
   - Zod v4 schemas validate all request payloads and Gemini JSON outputs.
   - `isAllowedMediaMimeType()` restricts uploads to safe image/audio allowlists (rejects SVG, HTML, executables).
   - `estimateBase64Bytes()` enforces ≤ 4 MB decoded size per attachment.
6. **Rate Limiting & Upstream Timeouts**:
   - `checkRateLimit()` enforces 20 req/min per client key on `/api/analyze` and `/api/fusion`.
   - `AbortController` enforces a 15-second timeout on Gemini requests.
7. **HTTP Security Headers (`next.config.ts`)**:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), geolocation=(self), microphone=(self)`

## Known Security Limitations

- The in-memory rate limiter resets on server restart and is per-instance (Cloud Run autoscaling requires Redis/Cloud Armor for global enforcement).
- Client-side incident storage uses browser `localStorage`, which is unencrypted and local to the device.
- No user authentication is enabled by design so emergency reporters can reach intake immediately without login friction.
