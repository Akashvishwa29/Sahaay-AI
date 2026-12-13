# Testing Strategy — Sahaay AI

## Test Suites

1. **Unit & Domain Tests (`tests/unit-coverage.test.ts`)**:
   - Verified Indian helpline lookups & fallback behavior
   - Seed incident epistemic separation invariants
   - Deterministic fallback classification across Fire, Medical, Road, Flood, Safety, and General categories
   - Zod schema contracts (`AnalyzeOutputSchema`, `FusionOutputSchema`)
2. **Security, Safety & Mocked-Gemini Tests (`tests/security-and-safety.test.ts`)**:
   - Media MIME allowlist & base64 size estimation
   - Prompt-injection detection & delimiter neutralization
   - Sliding-window rate limiter behavior
   - API key redaction in `safeLogError()`
   - Deterministic safety floor (prevents downgrading `CRITICAL`/`HIGH` emergencies)
   - Hallucinated resource ID removal
   - Fusion contradiction detection & disclaimer enforcement
   - Mocked Gemini HTTP 500 fallback & mocked live JSON schema parsing (no network needed in CI)
3. **Live Integration Smoke Tests (`tests/sahaay.test.mjs`)**:
   - SSR HTTP 200 checks across all primary routes
   - Live `/api/status`, `/api/analyze`, `/api/fusion`, and `400` negative validation tests

## Running Tests

```bash
# CI-safe unit, security, and safety tests with real src/lib coverage
node --test --experimental-test-coverage tests/unit-coverage.test.ts tests/security-and-safety.test.ts

# Live integration tests (requires running server on localhost:3000)
node --test tests/sahaay.test.mjs
```

## Coverage Scope & Honest Limitations

- Measured line coverage covers the **core domain, security, safety, resources, seed-data, and Gemini provider modules (`src/lib/*`)**: **95.73%** combined line coverage.
- React UI components (`src/app/**/*.tsx`, `src/components/*.tsx`) and browser-only APIs (`MediaRecorder`, `localStorage`, clipboard) are **not** included in Node's unit coverage report.
- Automated Playwright / Chrome DevTools visual screenshot QA and axe/Lighthouse audits are marked `NOT VERIFIED` until a browser debugging endpoint or Playwright browser binary is installed in the host environment.
