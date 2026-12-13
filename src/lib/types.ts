export type UrgencyLevel = "CRITICAL" | "HIGH" | "MODERATE" | "LOW";

export type IncidentModality = "text" | "image" | "screenshot" | "audio";

export type AnalysisMode = "live_gemini" | "simulated_fallback";

export interface ActionItem {
  id: string;
  title: string;
  detail: string;
  priority: "IMMEDIATE" | "NEXT" | "MONITOR";
  completed: boolean;
}

export interface EvidenceItem {
  id: string;
  type: IncidentModality;
  name: string;
  mimeType: string;
  previewUrl?: string;
  sizeBytes?: number;
  note?: string;
}

export interface ResourceRef {
  id: string;
  name: string;
  number: string;
  category: "Emergency" | "Medical" | "Fire" | "Police" | "Disaster" | "Support";
  description: string;
  sourceLabel: string;
  sourceUrl: string;
  coverage?: string;
}

export interface IncidentReport {
  id: string;
  title: string;
  category: string;
  urgency: UrgencyLevel;
  urgencyScore: number; // 0 - 100
  urgencyRationale: string;
  summary: string;
  locationLabel: string;
  coordinates: {
    x: number; // 0 - 100 relative SVG map coords
    y: number; // 0 - 100 relative SVG map coords
    lat?: number;
    lng?: number;
  };
  language: string;
  createdAt: string; // ISO
  modalities: IncidentModality[];
  analysisMode: AnalysisMode;
  isSimulatedData?: boolean;
  rawDescription: string;
  voiceTranscript?: string;
  evidenceItems: EvidenceItem[];
  userClaims: string[];
  observableEvidence: string[];
  aiInference: string[];
  missingInformation: string[];
  actions: ActionItem[];
  dispatcherScript: string;
  recommendedResourceIds: string[];
  fusedFromIds?: string[];
  contradictions?: string[];
  commonClaims?: string[];
}

export interface FusionAnalysis {
  unifiedTitle: string;
  unifiedCategory: string;
  urgency: UrgencyLevel;
  urgencyRationale: string;
  summary: string;
  commonClaims: string[];
  contradictions: string[];
  missingInformation: string[];
  correlationNote: string;
  recommendedActions: Array<{
    title: string;
    detail: string;
    priority: "IMMEDIATE" | "NEXT" | "MONITOR";
  }>;
  dispatcherScript: string;
  analysisMode: AnalysisMode;
  sourceIds: string[];
}
