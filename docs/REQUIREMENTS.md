# Requirements Traceability Matrix

| # | Mandatory Requirement | Implementation | Verification | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Multimodal emergency reporting** (text, image, screenshot, voice) | `src/app/report/page.tsx`, `src/app/api/analyze/route.ts`, `src/lib/security.ts` | Build + MIME/size unit tests + API validation | Implemented (UI browser upload QA: `NOT VERIFIED`) |
| 2 | **Real Gemini-powered emergency analysis** | `src/lib/gemini.ts` (`gemini-3.5-flash-lite` via `GEMINI_MODEL`) | Live integration tests (`tests/sahaay.test.mjs`) + mocked tests (`tests/security-and-safety.test.ts`) | **Verified** |
| 3 | **Urgency assessment & practical actions** | `src/lib/safety.ts` (deterministic floor), `src/app/incidents/[id]/page.tsx` | Unit tests covering all categories & safety floor override | **Verified** |
| 4 | **Verified emergency resource connections** | `src/lib/resources.ts` (`112`, `100`, `101`, `108`, `1078`, `1091`) | Web-verified against `.gov.in`/`.nic.in` + unit tests | **Verified** |
| 5 | **Structured & shareable reports** | `src/app/incidents/[id]/page.tsx` (Copy, JSON export, Print/PDF, editable 112 script) | Build + schema validation | Implemented (Browser export click QA: `NOT VERIFIED`) |
| 6 | **Hindi and English support** | `src/app/report/page.tsx` language selector → `src/lib/gemini.ts` prompt | Live Hindi & English `POST /api/analyze` tests | **Verified** |
| 7 | **Incident Fusion (signature feature)** | `src/app/fusion/page.tsx`, `src/app/api/fusion/route.ts`, `src/lib/gemini.ts` | Live Fusion API test + unit contradiction/disclaimer tests | **Verified** (Browser click QA: `NOT VERIFIED`) |
| 8 | **Safety disclaimer (not replacing 112)** | `src/app/page.tsx`, `src/app/report/page.tsx`, `src/app/incidents/[id]/page.tsx`, `src/components/AppShell.tsx` | Code & rendered HTML checks | **Verified** |
