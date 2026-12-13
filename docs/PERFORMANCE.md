# Performance & Efficiency — Sahaay AI

## Architecture Decisions Supporting Efficiency

- **Lightweight Vector Graphics:** The Incident Fusion graph, Metro Situation Map, and orbital hero overlays use native SVG + GPU-composited CSS animations instead of heavy 3D/WebGL or charting libraries.
- **Minimal Dependency Footprint:** Only 5 runtime dependencies (`next`, `react`, `react-dom`, `lucide-react`, `zod`). Zero UI component bloat, zero state-management libraries.
- **Server-Side Caching & Timeouts:** Gemini calls use `cache: "no-store"` (no accidental caching of private emergency reports), `15s` `AbortController` timeouts, and bounded retries on transient `429`/`503`.
- **Media Size Caps:** Uploads are validated to ≤ 4 MB decoded base64 before upstream submission; request `Content-Length` is rejected early when oversized.
- **Dead Code Removed:** Eliminated 354 lines of unused `HeroIntelDiagram.tsx`.

## Asset Sizes (Verified on Disk)

| Asset | Size | Notes |
| :--- | ---: | :--- |
| `public/images/earth-india.jpg` | ~621 KB | Photorealistic 3D Earth centered on India |
| `public/images/sahaay-robot.jpg` | ~266 KB | 3D white-and-blue assistant robot |

## Honest Measurement Limitations

- Automated Lighthouse LCP/CLS/INP lab scores and sustained load tests were **NOT VERIFIED** in this environment due to unavailable browser automation and to avoid exhausting live Gemini quotas on production.
