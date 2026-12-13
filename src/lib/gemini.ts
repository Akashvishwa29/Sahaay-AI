import type { z } from "zod";
import {
  detectPromptInjection,
  safeLogError,
  sanitizeUntrustedText,
} from "./security.ts";
import { enforceAnalyzeSafety, enforceFusionSafety } from "./safety.ts";
import { buildAnalyzePrompt, buildFusionPrompt } from "./prompts.ts";
import {
  AnalyzeOutputSchema,
  FusionOutputSchema,
  type AnalyzeRequestPayload,
  type FusionReportSummary,
} from "./schemas.ts";
import {
  buildDeterministicAnalysis,
  buildDeterministicFusion,
} from "./fallback.ts";
import type { AnalysisMode, FusionAnalysis, UrgencyLevel } from "./types.ts";

export {
  AnalyzeOutputSchema,
  FusionOutputSchema,
  buildDeterministicAnalysis,
  buildDeterministicFusion,
};
export type { AnalyzeRequestPayload, FusionReportSummary };

/** Returns the configured Gemini model ID (default: gemini-3.5-flash-lite). */
export function getGeminiModel(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
}

/** Returns whether a server-side Gemini API key is configured. */
export function hasGeminiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

function stripJsonFences(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

async function callGeminiJson(
  parts: Array<Record<string, unknown>>
): Promise<unknown> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("NO_GEMINI_API_KEY");
  }

  const model = getGeminiModel();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15_000);
    let res: Response;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
          },
        }),
        cache: "no-store",
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        throw new Error("GEMINI_EMPTY_RESPONSE");
      }
      return JSON.parse(stripJsonFences(rawText));
    }

    const errText = await res.text().catch(() => "");
    lastError = new Error(`GEMINI_HTTP_${res.status}: ${errText.slice(0, 200)}`);
    if (res.status !== 503 && res.status !== 429) {
      throw lastError;
    }
    await new Promise((r) => setTimeout(r, 800));
  }

  throw lastError ?? new Error("GEMINI_REQUEST_FAILED");
}

/**
 * Analyzes a multimodal emergency report using Gemini with XML delimiter
 * isolation, Zod validation, and deterministic post-AI safety guardrails.
 */
export async function analyzeEmergency(
  payload: AnalyzeRequestPayload
): Promise<
  z.infer<typeof AnalyzeOutputSchema> & { analysisMode: AnalysisMode }
> {
  const sanitizedDescription = sanitizeUntrustedText(payload.description, 4000);
  const sanitizedLocation = payload.locationLabel
    ? sanitizeUntrustedText(payload.locationLabel, 240)
    : undefined;
  const sanitizedLanguage = payload.language
    ? sanitizeUntrustedText(payload.language, 40)
    : "English";
  const injectionDetected =
    detectPromptInjection(payload.description) ||
    Boolean(
      payload.locationLabel && detectPromptInjection(payload.locationLabel)
    );

  const cleanPayload: AnalyzeRequestPayload = {
    ...payload,
    description: sanitizedDescription,
    locationLabel: sanitizedLocation,
    language: sanitizedLanguage,
  };

  if (!hasGeminiKey()) {
    return enforceAnalyzeSafety(
      buildDeterministicAnalysis(cleanPayload),
      sanitizedDescription,
      injectionDetected
    );
  }

  try {
    const prompt = buildAnalyzePrompt({
      language: sanitizedLanguage,
      locationLabel: sanitizedLocation,
      description: sanitizedDescription,
    });

    const parts: Array<Record<string, unknown>> = [{ text: prompt }];
    for (const media of payload.mediaParts ?? []) {
      parts.push({
        inlineData: {
          mimeType: media.mimeType,
          data: media.data,
        },
      });
    }

    const raw = await callGeminiJson(parts);
    const validated = AnalyzeOutputSchema.parse(raw);
    return enforceAnalyzeSafety(
      {
        ...validated,
        analysisMode: "live_gemini" as const,
      },
      sanitizedDescription,
      injectionDetected
    );
  } catch (err) {
    safeLogError("gemini.analyze", err);
    return enforceAnalyzeSafety(
      buildDeterministicAnalysis(cleanPayload),
      sanitizedDescription,
      injectionDetected
    );
  }
}

/**
 * Compares 2+ reports semantically to surface common claims, contradictions,
 * and missing info while enforcing that correlation is never verification.
 */
export async function compareReportsForFusion(
  reports: FusionReportSummary[]
): Promise<FusionAnalysis> {
  const highestUrgency: UrgencyLevel = reports.some(
    (r) => r.urgency === "CRITICAL"
  )
    ? "CRITICAL"
    : reports.some((r) => r.urgency === "HIGH")
    ? "HIGH"
    : reports.some((r) => r.urgency === "MODERATE")
    ? "MODERATE"
    : "LOW";

  const sanitizedReports = reports.map((r) => ({
    ...r,
    title: sanitizeUntrustedText(r.title, 200),
    locationLabel: sanitizeUntrustedText(r.locationLabel, 240),
    rawDescription: sanitizeUntrustedText(r.rawDescription, 2000),
  }));

  if (!hasGeminiKey()) {
    return enforceFusionSafety(
      buildDeterministicFusion(sanitizedReports),
      highestUrgency
    );
  }

  try {
    const prompt = buildFusionPrompt(sanitizedReports);

    const raw = await callGeminiJson([{ text: prompt }]);
    const validated = FusionOutputSchema.parse(raw);
    return enforceFusionSafety(
      {
        ...validated,
        analysisMode: "live_gemini",
        sourceIds: sanitizedReports.map((r) => r.id),
      },
      highestUrgency
    );
  } catch (err) {
    safeLogError("gemini.fusion", err);
    return enforceFusionSafety(
      buildDeterministicFusion(sanitizedReports),
      highestUrgency
    );
  }
}
