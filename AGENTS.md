<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Sahaay AI — Permanent Engineering & Safety Rules

## 1. Epistemic & Emergency Safety Rules
- **Never fabricate verification:** Always keep `userClaims`, `observableEvidence`, and `aiInference` strictly separated.
- **Correlation ≠ Verification:** Incident Fusion outputs must always carry an explicit correlation disclaimer and preserve all original source reports verbatim.
- **Deterministic safety guardrails outside prompts:** All AI outputs must pass through `src/lib/safety.ts` (`enforceAnalyzeSafety` / `enforceFusionSafety`) so life-safety incidents cannot be downgraded and hallucinated resource IDs are stripped.
- **Verified contacts only:** Only render emergency numbers stored in `src/lib/resources.ts` (`112`, `100`, `101`, `108`, `1078`, `1091`), verified against official `.gov.in` / `.nic.in` portals.
- **Always escalate:** Never claim Sahaay AI replaces official emergency dispatch services. Keep `Call 112` accessible from every primary screen.

## 2. Security Rules
- **Server-side keys only:** Never expose `GEMINI_API_KEY` to client components or logs. Use `safeLogError()` in `src/lib/security.ts`.
- **Untrusted input isolation:** Sanitize user text with `sanitizeUntrustedText()` and wrap inside `<untrusted_report_data>` XML delimiters before sending to Gemini.
- **Media validation:** Enforce MIME allowlists (`isAllowedMediaMimeType`) and 4 MB decoded size caps (`estimateBase64Bytes`).
- **Rate limiting & timeouts:** Protect API routes with `checkRateLimit()` and enforce `AbortController` timeouts (`15s`) on upstream Gemini calls.
- **Strict schemas:** Validate every API request and Gemini JSON response with Zod v4.

## 3. Code Quality & Verification
- Maintain strict TypeScript without unnecessary `any`.
- Separate business logic (`src/lib/`), API handlers (`src/app/api/`), and UI (`src/components/`, `src/app/`).
- Mock Gemini in CI unit/security tests; keep live Gemini smoke tests separate.
- Run `npm run lint`, `npx tsc --noEmit`, automated tests with coverage, `npm run build`, and `npm audit` before declaring changes complete.
- Never fabricate test results, scores, deployment URLs, or screenshots. Mark unverified items explicitly as `NOT VERIFIED`.
