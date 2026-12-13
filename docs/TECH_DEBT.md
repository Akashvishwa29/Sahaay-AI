# Technical Debt & Honest Limitations

1. **In-memory rate limiting:** Effective for single-instance deployment; multi-region Cloud Run scaling should move rate limiting to Redis or Cloud Armor.
2. **Local persistence (`localStorage`):** Reports created on one device are not shared with other devices or dispatch centers. A production rollout should add Firestore/Postgres with authenticated responder RBAC.
3. **Simulated baseline coordinates:** Seed incidents on the metro SVG map use relative SVG coordinates explicitly labeled `SIMULATED COORDS`.
4. **Offline fallback depth:** Rule-based keyword fallback cannot inspect image pixels or transcribe audio without a live `GEMINI_API_KEY`.
5. **Automated browser E2E & Lighthouse/axe:** Not yet executed in CI; adding Playwright with bundled Chromium will close the visual & accessibility automation gap.
6. **External benchmark access:** `HarshitUpadhyay32/Quilo_for_hack2skill` was not publicly indexed/reachable from web search in this environment, so benchmark engineering principles were applied conceptually rather than by inspecting that repository's exact files.
