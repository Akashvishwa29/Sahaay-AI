# Sahaay AI

**Emergency Intelligence & Multimodal Triage Platform**

## Problem Statement

Emergency information in India often arrives fragmented across panicked texts, photos, screenshots, and voice notes, making triage slow and error-prone. Sahaay AI transforms multimodal inputs into evidence-separated, dispatcher-ready triage reports in Hindi and English via Google Gemini. It is strictly a structuring and guidance aid and never replaces official emergency dispatch (**112**).

## Submission Overview

- **Chosen Vertical:** **LIFEBridge AI — Turning Real-World Crises into Action** (emergency triage & crisis communication for India).
- **Approach:** Capture chaotic multimodal evidence (text, photos, screenshots, voice) without login friction, isolate untrusted input inside `<untrusted_report_data>` XML delimiters, analyze via Google Gemini (`gemini-3.5-flash-lite`), and apply deterministic safety guardrails *outside* the prompt.
- **Logic:** Every report strictly separates **User Claims**, **Observable Evidence**, and **AI Inference**. A post-AI safety layer (`src/lib/safety.ts`) prevents downgrading critical/high life-safety incidents (in English & Hindi), strips hallucinated resource IDs, ensures `er-112` appears for urgent cases, and enforces the disclaimer that Incident Fusion correlation is never independent verification.
- **Functionality:** Multimodal intake (`/report`) with live Web Audio waveform & playback, evidence-separated Intelligence Reports (`/incidents/[id]`) with checklists, editable 112 scripts, Share/Copy/JSON/Print export, interactive Incident Fusion SVG graph (`/fusion`) with human-confirmed merging, Command Center dashboard (`/dashboard`), Hindi & English UI support, offline/low-connectivity banner, and a friendly 3D navigation robot assistant.
- **Assumptions:** Baseline demo records and metro map coordinates are explicitly labeled **SIMULATED**. Reports are stored locally in browser `localStorage` (no login required for emergency access). Official emergency numbers (`112`, `100`, `101`, `108`, `1078`, `1091`) are static verified references from `.gov.in`/`.nic.in` portals and do not represent live dispatch or bed availability.

**Live Production URL:** [https://sahaay-ai-tau.vercel.app](https://sahaay-ai-tau.vercel.app)  
**GitHub Repository:** [https://github.com/Akashvishwa29/Sahaay-AI](https://github.com/Akashvishwa29/Sahaay-AI)

Sahaay AI transforms fragmented emergency inputs — text descriptions, scene photos, map/chat screenshots, and voice memos — into structured, evidence-separated intelligence reports, prioritized action checklists, and dispatcher-ready `112` call scripts.

> **Safety Notice:** Sahaay AI is a triage and structuring aid, not an official emergency dispatch service. In life-threatening situations in India, call **112** immediately. Correlation between reports is never treated as independent factual verification.

---

## Core Features

- **Editorial Landing Page (`/`)** — Asymmetric 45/55 hero with an interactive dark-navy **Geospatial Signal Fusion** radar (clickable simulated nodes), interactive 3-scenario preview, Report → Understand → Act workflow, Incident Fusion showcase, and verified Indian emergency contacts (`112`, `108`, `101`, `100`, `1078`, `1091`).
- **Command Center Dashboard (`/dashboard`)** — Collapsible `232px` navy sidebar, asymmetric 12-column workspace, interactive SVG metro incident map with urgency rings and correlation vectors, real computed urgency distribution, filterable incident timeline with expandable details, and verified resource quick-dial cards.
- **Multimodal Emergency Intake (`/report`)** — Large description field with quick sample chips, validated photo & screenshot uploads (≤ 4 MB with previews), live `MediaRecorder` voice recording with Web Audio API animated waveform, timer, and `<audio>` playback, optional GPS/location input, multilingual selector (English, Hindi, Tamil, Telugu, Bengali, Marathi), and truthful active-modality processing status.
- **Evidence-Separated Intelligence Report (`/incidents/[id]`)** — Prominent urgency banner, summary, three distinct epistemic panels (**User Claims**, **Observable Evidence**, **AI Inference**), persistent interactive action checklist, expandable **Flagged Contradictions** and **Missing Information** accordions, evidence preview, editable `112` dispatcher call script, verified resource links, and sticky export toolbar (Copy Summary, Export JSON, Print/PDF).
- **Signature Incident Fusion (`/fusion`)** — Interactive SVG connected-node intelligence graph linking 2–4 source reports to a central Gemini node. Click any node to inspect verbatim original evidence, run real Gemini semantic comparison to surface **Common Claims**, **Contradictions**, and **Missing Info**, and confirm a merge that preserves all original report IDs and evidence.

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Next.js App Router (Client)"]
    LP["/ Landing Page\nInteractive Radar & Preview"]
    DB["/dashboard\nMap, Timeline & Stats"]
    RP["/report\nText, Photo, Screen, Audio"]
    IR["/incidents/[id]\nEvidence-Separated Report"]
    FS["/fusion\nInteractive SVG Node Graph"]
    LS[("localStorage\nIncident Persistence")]
  end

  subgraph Server["Next.js API Routes"]
    ST["GET /api/status"]
    AN["POST /api/analyze\nZod Schema Validation"]
    FU["POST /api/fusion\nSemantic Comparison"]
  end

  subgraph AI["Google Gemini API"]
    GM["gemini-3.5-flash-lite\n(via GEMINI_MODEL)"]
  end

  RP --> AN
  FS --> FU
  DB --> ST
  AN --> GM
  FU --> GM
  AN -.->|Fallback if no key| FB["Clearly-labeled\nDeterministic Draft"]
  FU -.->|Fallback if no key| FB
  RP --> LS
  IR --> LS
  DB --> LS
  FS --> LS
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | For live AI | Server-side Google Gemini API key (never exposed to browser) |
| `GEMINI_MODEL` | Optional | Defaults to `gemini-3.5-flash-lite` |

If `GEMINI_API_KEY` is omitted, Sahaay AI remains functional using a clearly labeled `SIMULATED FALLBACK` deterministic engine.

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your GEMINI_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Checks

```bash
npm run lint
npm run build
npm run start
```

---

## Verification Summary (Current Run)

| Check | Status |
| :--- | :--- |
| `npm run lint` | Passed (0 errors, 0 warnings) |
| `npx tsc --noEmit` | Verified during `next build` |
| `npm run build` | Passed |
| Live Gemini `POST /api/analyze` | Verified (`analysisMode: "live_gemini"`, `gemini-3.5-flash-lite`) |
| Live Gemini `POST /api/fusion` | Verified (`analysisMode: "live_gemini"`, common claims & contradictions) |
| Hindi / English API analysis | Verified (multilingual selector wired to Gemini prompt) |
| Browser screenshot QA | **NOT VERIFIED** — Chrome remote debugging not enabled on host |

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack)
- **Language:** TypeScript 5, React 19
- **Styling:** Tailwind CSS v4 (custom design tokens, zero purple AI gradients)
- **Validation:** Zod v4
- **Icons:** Lucide React
- **AI:** Google Gemini (`gemini-3.5-flash-lite`) via REST `generateContent`
- **Audio:** Native `MediaRecorder` + Web Audio API waveform visualization

---

## License

Built for emergency response prototyping and hackathon evaluation. Original incident records stored in demo mode are explicitly labeled simulated data.
