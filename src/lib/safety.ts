import { VERIFIED_RESOURCES } from "./resources.ts";
import type { FusionAnalysis, UrgencyLevel } from "./types.ts";

const VALID_RESOURCE_IDS = new Set(VERIFIED_RESOURCES.map((r) => r.id));

const URGENCY_RANK: Record<UrgencyLevel, number> = {
  LOW: 1,
  MODERATE: 2,
  HIGH: 3,
  CRITICAL: 4,
};

/** Returns the highest urgency level from a list, defaulting to LOW if empty. */
export function getHighestUrgency(levels: UrgencyLevel[]): UrgencyLevel {
  return levels.reduce<UrgencyLevel>(
    (highest, level) =>
      URGENCY_RANK[level] > URGENCY_RANK[highest] ? level : highest,
    "LOW"
  );
}

const CRITICAL_LIFE_SAFETY_RE =
  /(unconscious|not breathing|stopped breathing|cardiac|chest pain|chest pressure|heart attack|severe bleeding|heavy bleeding|trapped|gas leak|lpg leak|fire spreading|open flames|seizure|stroke|drowning|electrocution|बेहोश|सांस नहीं|सीने में दर्द|हार्ट अटैक|गैस लीक|फंस|आग फैल|खून बह रहा)/i;

const HIGH_SAFETY_RE =
  /(smoke|fire|flame|crash|collision|accident|injured|fracture|cannot move|bleeding|threat|assault|harass|violence|धुआं|धुआँ|आग|चिंगारी|दुर्घटना|एक्सीडेंट|घायल|चोट|खतरा)/i;

export function filterVerifiedResourceIds(
  ids: string[],
  urgency: UrgencyLevel
): string[] {
  const verified = Array.from(
    new Set(ids.filter((id) => VALID_RESOURCE_IDS.has(id)))
  );
  if (
    (urgency === "CRITICAL" || urgency === "HIGH") &&
    !verified.includes("er-112")
  ) {
    verified.unshift("er-112");
  }
  if (verified.length === 0) {
    return ["er-112"];
  }
  return verified;
}

export function enforceUrgencyFloor(
  current: UrgencyLevel,
  rawText: string
): UrgencyLevel {
  if (
    CRITICAL_LIFE_SAFETY_RE.test(rawText) &&
    URGENCY_RANK[current] < URGENCY_RANK.CRITICAL
  ) {
    return "CRITICAL";
  }
  if (
    HIGH_SAFETY_RE.test(rawText) &&
    URGENCY_RANK[current] < URGENCY_RANK.HIGH
  ) {
    return "HIGH";
  }
  return current;
}

export function enforceAnalyzeSafety<
  T extends {
    urgency: UrgencyLevel;
    urgencyScore: number;
    recommendedResourceIds: string[];
    aiInference: string[];
  },
>(result: T, rawText: string, injectionDetected: boolean): T {
  const safeUrgency = enforceUrgencyFloor(result.urgency, rawText);
  const safeScore =
    safeUrgency === "CRITICAL"
      ? Math.max(result.urgencyScore, 90)
      : safeUrgency === "HIGH"
      ? Math.max(result.urgencyScore, 75)
      : result.urgencyScore;
  const safeResources = filterVerifiedResourceIds(
    result.recommendedResourceIds,
    safeUrgency
  );
  const inference = [...result.aiInference];
  if (injectionDetected) {
    inference.push(
      "Safety note: Input contained instruction-like text that was treated strictly as untrusted report data."
    );
  }
  return {
    ...result,
    urgency: safeUrgency,
    urgencyScore: Math.min(100, Math.max(0, Math.round(safeScore))),
    recommendedResourceIds: safeResources,
    aiInference: inference,
  };
}

export function enforceFusionSafety(
  result: FusionAnalysis,
  sourceHighestUrgency: UrgencyLevel
): FusionAnalysis {
  const safeUrgency =
    URGENCY_RANK[result.urgency] < URGENCY_RANK[sourceHighestUrgency]
      ? sourceHighestUrgency
      : result.urgency;

  const hasDisclaimer = /not\s+(independent\s+)?verification/i.test(
    result.correlationNote
  );
  const correlationNote = hasDisclaimer
    ? result.correlationNote
    : `${result.correlationNote ? result.correlationNote.trim() + " " : ""}Correlation is NOT independent verification. Original source reports remain preserved.`;

  return {
    ...result,
    urgency: safeUrgency,
    correlationNote,
  };
}
