import { z } from "zod";
import type { IncidentModality } from "./types.ts";

export const UrgencySchema = z.enum(["CRITICAL", "HIGH", "MODERATE", "LOW"]);

export const ActionPrioritySchema = z.enum(["IMMEDIATE", "NEXT", "MONITOR"]);

export const AnalyzeOutputSchema = z.object({
  title: z.string().min(4),
  category: z.string().min(2),
  urgency: UrgencySchema,
  urgencyScore: z.number().min(0).max(100),
  urgencyRationale: z.string().min(5),
  summary: z.string().min(10),
  userClaims: z.array(z.string()).min(1),
  observableEvidence: z.array(z.string()).min(1),
  aiInference: z.array(z.string()).min(1),
  missingInformation: z.array(z.string()).min(1),
  actions: z
    .array(
      z.object({
        title: z.string(),
        detail: z.string(),
        priority: ActionPrioritySchema,
      })
    )
    .min(2),
  dispatcherScript: z.string().min(15),
  recommendedResourceIds: z.array(z.string()).min(1),
  voiceTranscript: z
    .string()
    .nullable()
    .optional()
    .transform((v) => v ?? undefined),
});

export const FusionOutputSchema = z.object({
  unifiedTitle: z.string().min(4),
  unifiedCategory: z.string().min(2),
  urgency: UrgencySchema,
  urgencyRationale: z.string().min(5),
  summary: z.string().min(10),
  commonClaims: z.array(z.string()),
  contradictions: z.array(z.string()),
  missingInformation: z.array(z.string()),
  correlationNote: z.string(),
  recommendedActions: z.array(
    z.object({
      title: z.string(),
      detail: z.string(),
      priority: ActionPrioritySchema,
    })
  ),
  dispatcherScript: z.string().min(15),
});

export interface InlineMediaPart {
  mimeType: string;
  data: string;
}

export interface AnalyzeRequestPayload {
  description: string;
  locationLabel?: string;
  language?: string;
  modalities: IncidentModality[];
  mediaParts?: InlineMediaPart[];
}

export interface FusionReportSummary {
  id: string;
  title: string;
  category: string;
  urgency: z.infer<typeof UrgencySchema>;
  locationLabel: string;
  createdAt: string;
  rawDescription: string;
  userClaims: string[];
  observableEvidence: string[];
}
