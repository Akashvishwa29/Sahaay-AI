import type { z } from "zod";
import type {
  AnalysisMode,
  FusionAnalysis,
  UrgencyLevel,
} from "./types.ts";
import type {
  AnalyzeOutputSchema,
  AnalyzeRequestPayload,
  FusionReportSummary,
} from "./schemas.ts";

interface CategoryDetection {
  category: string;
  urgency: UrgencyLevel;
  score: number;
  resourceIds: string[];
  rationale: string;
}

/**
 * Rule-based emergency classification used strictly as an offline fallback
 * when Gemini is unconfigured or temporarily unavailable.
 */
export function detectCategoryAndUrgency(text: string): CategoryDetection {
  const lower = text.toLowerCase();
  if (/(fire|smoke|flame|burn|gas leak|cylinder|spark|explos)/.test(lower)) {
    const severe =
      /(trap|inside|floor|child|elderly|heavy|black|spread|building)/.test(lower);
    return {
      category: "Fire & Smoke",
      urgency: severe ? "CRITICAL" : "HIGH",
      score: severe ? 93 : 82,
      resourceIds: ["er-112", "fire-101", "med-108"],
      rationale:
        "Potential fire, smoke, or hazardous combustion reported; rapid fire dispatch and safe evacuation perimeter required.",
    };
  }
  if (
    /(chest|heart|unconscious|breath|bleed|seizure|stroke|collapse|overdose|ambulance)/.test(
      lower
    )
  ) {
    return {
      category: "Medical Emergency",
      urgency: "CRITICAL",
      score: 95,
      resourceIds: ["med-108", "er-112"],
      rationale:
        "Acute medical symptoms described that may involve life-threatening airway, breathing, cardiac, or trauma risk.",
    };
  }
  if (
    /(accident|crash|collision|hit|scooter|car|bike|highway|road|injured|fracture)/.test(
      lower
    )
  ) {
    const severe =
      /(unconscious|bleed|head|cannot move|trapped|highway)/.test(lower);
    return {
      category: "Road Accident",
      urgency: severe ? "CRITICAL" : "HIGH",
      score: severe ? 90 : 79,
      resourceIds: ["er-112", "med-108", "pol-100"],
      rationale:
        "Vehicle collision with reported injury and potential secondary traffic hazard requiring ambulance and traffic control.",
    };
  }
  if (
    /(flood|waterlog|rain|submerg|storm|tree fall|landslide|earthquake)/.test(
      lower
    )
  ) {
    return {
      category: "Flood / Weather",
      urgency: "MODERATE",
      score: 61,
      resourceIds: ["ndma-1078", "er-112"],
      rationale:
        "Environmental hazard impacting access or mobility; monitor electrical pole proximity and drainage clearance.",
    };
  }
  if (
    /(harass|threat|assault|violence|stalk|follow|unsafe|women)/.test(lower)
  ) {
    return {
      category: "Personal Safety",
      urgency: "HIGH",
      score: 86,
      resourceIds: ["er-112", "pol-100", "women-1091"],
      rationale:
        "Immediate personal safety concern reported requiring rapid police awareness and safe relocation guidance.",
    };
  }
  return {
    category: "General Safety",
    urgency: "MODERATE",
    score: 58,
    resourceIds: ["er-112", "pol-100"],
    rationale:
      "Insufficient severe life-threat indicators detected in text alone; verify on-scene status and escalate via 112 if conditions worsen.",
  };
}

/**
 * Produces a clearly labeled deterministic offline triage draft preserving
 * epistemic separation between userClaims, observableEvidence, and aiInference.
 */
export function buildDeterministicAnalysis(
  payload: AnalyzeRequestPayload
): z.infer<typeof AnalyzeOutputSchema> & { analysisMode: AnalysisMode } {
  const cleanText =
    payload.description.trim() ||
    "Multimodal emergency submission attached without accompanying written summary.";
  const location = payload.locationLabel?.trim() || "Location not yet specified";
  const detected = detectCategoryAndUrgency(cleanText);
  const firstSentence =
    cleanText.split(/[.!?\n]/)[0]?.trim() || cleanText.slice(0, 72);
  const title =
    firstSentence.length > 62 ? `${firstSentence.slice(0, 59)}…` : firstSentence;

  const hasImage =
    payload.modalities.includes("image") ||
    payload.modalities.includes("screenshot");
  const hasAudio = payload.modalities.includes("audio");

  const observable: string[] = [
    `Written report submitted in ${payload.language || "English"} (${cleanText.length} characters).`,
    `Location provided: ${location}.`,
  ];
  if (hasImage) {
    observable.push(
      "Visual media file attached by reporter (automated pixel-level inspection unavailable in offline simulated mode)."
    );
  }
  if (hasAudio) {
    observable.push(
      "Audio recording attached by reporter (live transcription requires Gemini API key)."
    );
  }

  return {
    analysisMode: "simulated_fallback",
    title: title.charAt(0).toUpperCase() + title.slice(1),
    category: detected.category,
    urgency: detected.urgency,
    urgencyScore: detected.score,
    urgencyRationale: detected.rationale,
    summary: `Structured triage summary (simulated offline analysis): ${cleanText.slice(0, 260)}${cleanText.length > 260 ? "…" : ""}`,
    userClaims: [
      `Reporter states: "${firstSentence.slice(0, 140)}${firstSentence.length > 140 ? "…" : ""}"`,
      "Severity and occupant details are self-reported and have not been independently verified.",
    ],
    observableEvidence: observable,
    aiInference: [
      `Keyword and context classification maps this incident to "${detected.category}" with ${detected.urgency} priority (rule-based fallback, not live Gemini vision/audio inference).`,
      "First responders should confirm exact scene hazards and headcount on arrival.",
    ],
    missingInformation: [
      location === "Location not yet specified"
        ? "Exact street address, nearest landmark, or GPS pin for rapid dispatch."
        : "Specific floor, gate code, or clearest vehicle approach lane at the reported location.",
      "Confirmed number of people affected, injured, or potentially trapped.",
      "Whether immediate secondary hazards exist (electricity, traffic, fuel leak, spreading smoke).",
    ],
    actions: [
      {
        title: "Call 112 immediately if life or property is at risk",
        detail:
          "Use the verified dispatcher call script below to deliver clear location and status in under 30 seconds.",
        priority: "IMMEDIATE",
      },
      {
        title: "Maintain a safe perimeter and do not enter active hazards",
        detail:
          "Move bystanders upwind or onto raised safe ground and keep approach lanes clear for responders.",
        priority: "IMMEDIATE",
      },
      {
        title: "Verify missing critical facts while waiting",
        detail:
          "Confirm exact entrance landmark, headcount, and any visible changes without putting yourself in danger.",
        priority: "NEXT",
      },
      {
        title: "Preserve original evidence",
        detail:
          "Retain photos, screenshots, and voice notes unchanged for official responders.",
        priority: "MONITOR",
      },
    ],
    dispatcherScript: `Emergency report at ${location}. Category: ${detected.category}. Summary: ${firstSentence.slice(0, 160)}. Urgency assessed as ${detected.urgency} (triage draft). Requesting appropriate emergency dispatch (${detected.resourceIds.includes("fire-101") ? "Fire 101, " : ""}${detected.resourceIds.includes("med-108") ? "Ambulance 108, " : ""}ERSS 112). Please confirm dispatch ETA.`,
    recommendedResourceIds: detected.resourceIds,
    voiceTranscript: hasAudio
      ? "[Simulated placeholder: Configure GEMINI_API_KEY on the server to enable automatic speech-to-text transcription of uploaded audio.]"
      : undefined,
  };
}

/**
 * Produces a deterministic multi-report correlation synthesis when live Gemini
 * is unavailable, preserving contradictions and an explicit non-verification notice.
 */
export function buildDeterministicFusion(
  reports: FusionReportSummary[]
): FusionAnalysis {
  const highestUrgency: UrgencyLevel = reports.some(
    (r) => r.urgency === "CRITICAL"
  )
    ? "CRITICAL"
    : reports.some((r) => r.urgency === "HIGH")
    ? "HIGH"
    : reports.some((r) => r.urgency === "MODERATE")
    ? "MODERATE"
    : "LOW";

  const categories = Array.from(new Set(reports.map((r) => r.category)));
  const locations = Array.from(new Set(reports.map((r) => r.locationLabel)));
  const sameCategory = categories.length === 1;

  const commonClaims: string[] = [];
  if (sameCategory) {
    commonClaims.push(
      `All ${reports.length} selected reports are classified under "${categories[0]}".`
    );
  }
  const joinedText = reports
    .map((r) => r.rawDescription.toLowerCase())
    .join(" ");
  if (joinedText.includes("smoke")) {
    commonClaims.push(
      "Multiple reports reference visible smoke in the vicinity."
    );
  }
  if (
    joinedText.includes("evacuat") ||
    joinedText.includes("outside") ||
    joinedText.includes("stairs")
  ) {
    commonClaims.push(
      "Reports indicate occupants exiting or moving outside the affected structure."
    );
  }
  if (commonClaims.length === 0) {
    commonClaims.push(
      "Reports share overlapping timeframe context; manual review required to confirm whether they represent one physical incident."
    );
  }

  const contradictions: string[] = [];
  if (locations.length > 1) {
    contradictions.push(
      `Location descriptions differ across reports: ${locations.join(" vs. ")}.`
    );
  }
  if (joinedText.includes("3rd floor") && joinedText.includes("ac unit")) {
    contradictions.push(
      "Source origin differs: one report cites a 3rd-floor window, while another cites a rear outdoor AC compressor unit."
    );
  }
  if (contradictions.length === 0) {
    contradictions.push(
      "No explicit factual contradiction detected in heuristic comparison; verify exact floor/lane on scene."
    );
  }

  return {
    unifiedTitle: sameCategory
      ? `Fused ${categories[0]} (${reports.length} correlated reports)`
      : `Correlated Multi-Report Incident (${reports.map((r) => r.id).join(" + ")})`,
    unifiedCategory: categories[0] || "General Safety",
    urgency: highestUrgency,
    urgencyRationale: `Escalated to ${highestUrgency} based on the highest-severity signal across ${reports.length} correlated reports.`,
    summary: `Unified synthesis combining ${reports.length} source reports (${reports.map((r) => r.id).join(", ")}). Note: Correlation is NOT independent verification. All original evidence and witness statements remain preserved separately.`,
    commonClaims,
    contradictions,
    missingInformation: [
      "Official responder confirmation linking all reports to a single physical site.",
      "Unified headcount of evacuees and any unconfirmed trapped individuals.",
      "Fastest unobstructed access lane for fire/ambulance vehicles.",
    ],
    correlationNote:
      "Correlation indicates semantic/spatial overlap between submitted reports. It does NOT constitute independent factual verification.",
    recommendedActions: [
      {
        title: "Treat all cited locations as active check-points",
        detail: `Relay conflicting location notes (${locations.join(" / ")}) to 112 dispatch so responders inspect both points.`,
        priority: "IMMEDIATE",
      },
      {
        title: "Preserve each source report verbatim",
        detail:
          "Do not overwrite original bystander descriptions when confirming the merge.",
        priority: "NEXT",
      },
      {
        title: "Re-verify missing headcount and hazards",
        detail:
          "Confirm whether secondary reports describe the same hazard spreading or a distinct event.",
        priority: "MONITOR",
      },
    ],
    dispatcherScript: `Consolidated report referencing ${reports.map((r) => r.id).join(" and ")}. Highest urgency: ${highestUrgency}. Reported locations: ${locations.join("; ")}. Key overlap: ${commonClaims[0]} Notable discrepancy to inspect: ${contradictions[0]} Please verify on scene.`,
    analysisMode: "simulated_fallback",
    sourceIds: reports.map((r) => r.id),
  };
}
