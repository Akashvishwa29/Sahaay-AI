import type { FusionAnalysis, IncidentReport } from "./types.ts";

/**
 * Formats a concise, plain-text summary suitable for copying or sharing with
 * emergency contacts or dispatch coordinators.
 */
export function formatReportSummary(
  incident: Pick<
    IncidentReport,
    "id" | "title" | "urgency" | "urgencyScore" | "category" | "locationLabel" | "summary"
  >,
  dispatcherScript: string
): string {
  return [
    `Sahaay AI Emergency Report — ${incident.id}`,
    `Title: ${incident.title}`,
    `Urgency: ${incident.urgency} (${incident.urgencyScore}/100)`,
    `Category: ${incident.category}`,
    `Location: ${incident.locationLabel}`,
    `Summary: ${incident.summary}`,
    "",
    "Dispatcher Script (112):",
    dispatcherScript,
  ].join("\n");
}

/** Formats elapsed seconds as MM:SS for voice recording timers. */
export function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60)
    .toString()
    .padStart(2, "0");
  const s = (safe % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

/** Estimates spoken word count and read time for 112 dispatcher scripts. */
export function measureScriptReadTime(script: string): {
  wordCount: number;
  estSeconds: number;
} {
  const trimmed = script.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const estSeconds = Math.max(8, Math.round(wordCount / 2.4));
  return { wordCount, estSeconds };
}

/**
 * Constructs a merged IncidentReport from a human-confirmed FusionAnalysis while
 * preserving every original source report ID, raw description, and evidence item.
 */
export function buildMergedIncident(
  newId: string,
  fusionResult: FusionAnalysis,
  selectedReports: IncidentReport[]
): IncidentReport {
  const primary = selectedReports[0];
  const combinedModalities = Array.from(
    new Set(selectedReports.flatMap((r) => r.modalities))
  );

  return {
    id: newId,
    title: fusionResult.unifiedTitle,
    category: fusionResult.unifiedCategory,
    urgency: fusionResult.urgency,
    urgencyScore: Math.max(...selectedReports.map((r) => r.urgencyScore)),
    urgencyRationale: fusionResult.urgencyRationale,
    summary: fusionResult.summary,
    locationLabel: Array.from(
      new Set(selectedReports.map((r) => r.locationLabel))
    ).join(" / "),
    coordinates: primary.coordinates,
    language: primary.language,
    createdAt: new Date().toISOString(),
    modalities: combinedModalities,
    analysisMode: fusionResult.analysisMode,
    isSimulatedData: selectedReports.every((r) => r.isSimulatedData),
    rawDescription: selectedReports
      .map((r) => `[${r.id}] ${r.rawDescription}`)
      .join("\n\n"),
    evidenceItems: selectedReports.flatMap((r) => r.evidenceItems),
    userClaims: Array.from(
      new Set([
        ...fusionResult.commonClaims,
        ...selectedReports.flatMap((r) => r.userClaims.slice(0, 1)),
      ])
    ),
    observableEvidence: Array.from(
      new Set(selectedReports.flatMap((r) => r.observableEvidence))
    ),
    aiInference: [
      fusionResult.correlationNote,
      ...fusionResult.contradictions.map((c) => `Contradiction: ${c}`),
    ],
    missingInformation: fusionResult.missingInformation,
    actions: fusionResult.recommendedActions.map((a, idx) => ({
      id: `fused-act-${idx + 1}`,
      title: a.title,
      detail: a.detail,
      priority: a.priority,
      completed: false,
    })),
    dispatcherScript: fusionResult.dispatcherScript,
    recommendedResourceIds: Array.from(
      new Set(selectedReports.flatMap((r) => r.recommendedResourceIds))
    ),
    fusedFromIds: selectedReports.map((r) => r.id),
    contradictions: fusionResult.contradictions,
    commonClaims: fusionResult.commonClaims,
  };
}
