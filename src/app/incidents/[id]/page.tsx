"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  PhoneCall,
  Copy,
  Check,
  Download,
  Printer,
  GitMerge,
  MapPin,
  Clock,
  Globe,
  MessageSquareWarning,
  Eye,
  Sparkles,
  HelpCircle,
  ExternalLink,
  CheckSquare,
  Square,
  FileText,
  Image as ImageIcon,
  Mic,
  ArrowLeft,
  AlertTriangle,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Share2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ModalityChip, UrgencyBadge } from "@/components/UrgencyBadge";
import {
  formatRelativeTime,
  getIncidentById,
  updateDispatcherScript,
  updateIncidentAction,
} from "@/lib/store";
import { formatReportSummary, measureScriptReadTime } from "@/lib/formatters";
import { getResourcesByIds } from "@/lib/resources";
import type { IncidentReport, UrgencyLevel } from "@/lib/types";

const BANNER_STYLE: Record<UrgencyLevel, string> = {
  CRITICAL: "bg-[#991B1B] border-[#7F1D1D] text-white",
  HIGH: "bg-[#9A3412] border-[#7C2D12] text-white",
  MODERATE: "bg-[#92400E] border-[#78350F] text-white",
  LOW: "bg-[#115E59] border-[#134E4A] text-white",
};

function IncidentReportContent() {
  const params = useParams<{ id: string }>();
  const incidentId = params?.id;
  const [incident, setIncident] = useState<IncidentReport | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [scriptDraft, setScriptDraft] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showMissing, setShowMissing] = useState(true);
  const [showContradictions, setShowContradictions] = useState(true);

  useEffect(() => {
    if (!incidentId) return;
    const id = window.requestAnimationFrame(() => {
      const found = getIncidentById(incidentId);
      if (found) {
        setIncident(found);
        setScriptDraft(found.dispatcherScript);
      }
      setLoaded(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, [incidentId]);

  const handleToggleAction = (actionId: string, nextCompleted: boolean) => {
    if (!incident) return;
    const updated = updateIncidentAction(incident.id, actionId, nextCompleted);
    if (updated) setIncident(updated);
  };

  const handleScriptChange = (val: string) => {
    setScriptDraft(val);
    if (!incident) return;
    const updated = updateDispatcherScript(incident.id, val);
    if (updated) setIncident(updated);
  };

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadJson = () => {
    if (!incident) return;
    const blob = new Blob([JSON.stringify(incident, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${incident.id}-sahaay-report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!loaded) {
    return (
      <AppShell
        breadcrumbs={[
          { label: "Command Center", href: "/dashboard" },
          { label: "Loading report…" },
        ]}
      >
        <div className="space-y-4">
          <div className="h-28 rounded-xl skeleton" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-44 rounded-xl skeleton" />
            <div className="h-44 rounded-xl skeleton" />
            <div className="h-44 rounded-xl skeleton" />
          </div>
        </div>
      </AppShell>
    );
  }

  if (!incident) {
    return (
      <AppShell
        breadcrumbs={[
          { label: "Command Center", href: "/dashboard" },
          { label: "Report Not Found" },
        ]}
      >
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center max-w-lg mx-auto">
          <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto mb-3" />
          <h1 className="text-lg font-semibold text-slate-900">
            Incident {incidentId} not found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            This report may have been cleared from local browser storage.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Center
            </Link>
            <Link
              href="/report"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1220] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
            >
              Report Emergency
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const completedCount = incident.actions.filter((a) => a.completed).length;
  const totalActions = incident.actions.length;
  const actionPct =
    totalActions > 0 ? Math.round((completedCount / totalActions) * 100) : 0;
  const { wordCount, estSeconds } = measureScriptReadTime(scriptDraft);
  const resources = getResourcesByIds(incident.recommendedResourceIds);

  const summaryExportText = formatReportSummary(incident, scriptDraft);

  return (
    <AppShell
      breadcrumbs={[
        { label: "Command Center", href: "/dashboard" },
        { label: incident.id },
      ]}
      headerActions={
        <Link
          href="/fusion"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          <GitMerge className="h-3.5 w-3.5" />
          <span>Fusion</span>
        </Link>
      }
    >
      <div className="space-y-6 pb-20">
        {/* Strong Urgency Banner */}
        <section
          className={`rounded-xl border p-5 sm:p-6 ${BANNER_STYLE[incident.urgency]}`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded bg-black/25">
                  {incident.id}
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] px-2 py-0.5 rounded bg-white text-slate-900">
                  {incident.urgency} • {incident.urgencyScore}/100
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded bg-black/20 border border-white/20">
                  {incident.analysisMode === "live_gemini"
                    ? "LIVE GEMINI ANALYSIS"
                    : "SIMULATED FALLBACK"}
                </span>
                {incident.isSimulatedData && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 rounded bg-amber-300 text-amber-950 font-semibold">
                    DEMO RECORD
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug">
                {incident.title}
              </h1>
              <p className="text-sm text-white/90 max-w-3xl leading-relaxed">
                {incident.urgencyRationale}
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap sm:flex-col gap-2">
              <a
                href="tel:112"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white text-[#991B1B] hover:bg-slate-100 px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call 112 Now</span>
              </a>
              <span className="text-[11px] text-white/80 text-center font-mono">
                Human review required
              </span>
            </div>
          </div>
        </section>

        {/* Provenance notice when fallback */}
        {incident.analysisMode !== "live_gemini" && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              <strong>Offline simulated analysis:</strong> No server-side{" "}
              <code className="font-mono">GEMINI_API_KEY</code> was active when
              this report was generated. Evidence separation and triage drafts
              are produced deterministically and should be verified directly.
            </span>
          </div>
        )}

        {/* Incident Summary + Metadata */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-4 mb-4 border-b border-slate-100 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {incident.locationLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              {formatRelativeTime(incident.createdAt)} IST
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-slate-400" />
              {incident.language}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-slate-600">Category:</span>
              <span className="font-semibold text-slate-800">
                {incident.category}
              </span>
            </span>
            <div className="flex items-center gap-1">
              {incident.modalities.map((m) => (
                <ModalityChip key={m} modality={m} />
              ))}
            </div>
          </div>

          <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-slate-500 mb-2">
            Incident Summary
          </h2>
          <p className="text-[15px] text-slate-800 leading-relaxed max-w-4xl">
            {incident.summary}
          </p>

          {incident.fusedFromIds && incident.fusedFromIds.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                <GitMerge className="h-3.5 w-3.5" />
                Merged from preserved source reports:
              </span>
              {incident.fusedFromIds.map((srcId) => (
                <Link
                  key={srcId}
                  href={`/incidents/${srcId}`}
                  className="font-mono font-semibold px-2 py-0.5 rounded border border-teal-200 bg-teal-50 text-teal-900 hover:bg-teal-100"
                >
                  {srcId}
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Three Distinct Evidence Panels */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Evidence Separation
            </h2>
            <span className="font-mono text-[11px] text-slate-600">
              Epistemic provenance enforced
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-3">
                <MessageSquareWarning className="h-4 w-4 text-slate-500" />
                <span>User Claims</span>
                <span className="ml-auto font-mono text-[10px] text-slate-600">
                  UNVERIFIED
                </span>
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-slate-700 leading-relaxed">
                {incident.userClaims.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] mb-3">
                <Eye className="h-4 w-4 text-[#0D9488]" />
                <span>Observable Evidence</span>
                <span className="ml-auto font-mono text-[10px] text-[#0F766E]">
                  GROUNDED
                </span>
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-slate-800 leading-relaxed">
                {incident.observableEvidence.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1E40AF] mb-3">
                <Sparkles className="h-4 w-4 text-[#1D4ED8]" />
                <span>AI Inference</span>
                <span className="ml-auto font-mono text-[10px] text-[#1E40AF]">
                  DRAFT
                </span>
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-slate-800 leading-relaxed">
                {incident.aiInference.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Action Checklist + Dispatcher Script */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Prioritized Action Checklist */}
          <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50/70">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Prioritized Action Checklist
                </h2>
                <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                  {completedCount} of {totalActions} steps completed ({actionPct}%)
                </p>
              </div>
              <div
                role="progressbar"
                aria-valuenow={actionPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Action checklist progress"
                className="w-28 h-2 rounded-full bg-slate-200 overflow-hidden shrink-0"
              >
                <div
                  className="h-full bg-[#0D9488] transition-all duration-300"
                  style={{ width: `${actionPct}%` }}
                />
              </div>
            </div>

            <ul className="divide-y divide-slate-100">
              {incident.actions.map((action) => (
                <li key={action.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={action.completed}
                    onClick={() =>
                      handleToggleAction(action.id, !action.completed)
                    }
                    className={`w-full text-left px-5 py-4 flex items-start gap-3.5 transition-colors cursor-pointer ${
                      action.completed
                        ? "bg-slate-50/60"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    {action.completed ? (
                      <CheckSquare className="h-5 w-5 text-[#0D9488] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            action.completed
                              ? "line-through text-slate-600"
                              : "text-slate-900"
                          }`}
                        >
                          {action.title}
                        </span>
                        <span
                          className={`font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded border ${
                            action.priority === "IMMEDIATE"
                              ? "bg-red-50 text-red-700 border-red-200"
                              : action.priority === "NEXT"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          {action.priority}
                        </span>
                      </div>
                      <p
                        className="mt-1 text-xs leading-relaxed text-slate-600"
                      >
                        {action.detail}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Editable Dispatcher Call Script */}
          <section className="lg:col-span-5 rounded-xl border border-[#FECACA] bg-white overflow-hidden">
            <div className="px-5 py-3.5 bg-[#FEF2F2] border-b border-[#FECACA] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#DC2626]" />
                <h2 className="text-sm font-semibold text-[#7F1D1D]">
                  112 Dispatcher Call Script
                </h2>
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#991B1B] tabular-nums">
                ~{estSeconds}s read
              </span>
            </div>
            <div className="p-5 space-y-3">
              <label htmlFor="dispatcher-script" className="sr-only">
                Editable dispatcher call script
              </label>
              <textarea
                id="dispatcher-script"
                rows={7}
                value={scriptDraft}
                onChange={(e) => handleScriptChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3.5 text-[13.5px] leading-relaxed text-slate-900 focus:bg-white focus:border-[#DC2626] focus:outline-none"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {wordCount} words • auto-saved
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(scriptDraft, "script")}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1220] hover:bg-[#1E293B] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  {copiedKey === "script" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Script</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Missing Information & Contradictions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-6 space-y-4">
            {incident.contradictions && incident.contradictions.length > 0 && (
              <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowContradictions((v) => !v)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                  aria-expanded={showContradictions}
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#991B1B] uppercase tracking-[0.08em] font-mono">
                    <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
                    <span>
                      Flagged Contradictions ({incident.contradictions.length})
                    </span>
                  </span>
                  {showContradictions ? (
                    <ChevronUp className="h-4 w-4 text-[#991B1B]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#991B1B]" />
                  )}
                </button>
                {showContradictions && (
                  <ul className="px-5 pb-4 space-y-2 text-[13.5px] text-red-950 leading-relaxed">
                    {incident.contradictions.map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#DC2626] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] overflow-hidden">
              <button
                type="button"
                onClick={() => setShowMissing((v) => !v)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                aria-expanded={showMissing}
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#92400E] uppercase tracking-[0.08em] font-mono">
                  <HelpCircle className="h-4 w-4 text-[#D97706]" />
                  <span>
                    Missing Information ({incident.missingInformation.length})
                  </span>
                </span>
                {showMissing ? (
                  <ChevronUp className="h-4 w-4 text-[#92400E]" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#92400E]" />
                )}
              </button>
              {showMissing && (
                <ul className="px-5 pb-4 space-y-2.5 text-[13.5px] text-amber-950 leading-relaxed">
                  {incident.missingInformation.map((item, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Evidence Preview
              </h2>
              <UrgencyBadge urgency={incident.urgency} />
            </div>

            <div className="space-y-3">
              {incident.evidenceItems.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex items-start gap-3"
                >
                  {ev.previewUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={ev.previewUrl}
                      alt={ev.name}
                      className="h-14 w-14 rounded-md object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-md bg-white border border-slate-200 flex items-center justify-center shrink-0 text-slate-500">
                      {ev.type === "audio" ? (
                        <Mic className="h-4 w-4" />
                      ) : ev.type === "image" || ev.type === "screenshot" ? (
                        <ImageIcon className="h-4 w-4" />
                      ) : (
                        <FileText className="h-4 w-4" />
                      )}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {ev.name}
                    </p>
                    <p className="text-[11px] font-mono uppercase text-slate-500">
                      {ev.type}
                    </p>
                    {ev.note && (
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                        {ev.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {incident.voiceTranscript && (
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500 mb-1">
                    Audio Transcript
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    &ldquo;{incident.voiceTranscript}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Verified Resource Cards */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
            <h2 className="text-sm font-semibold text-slate-900">
              Recommended Verified Resources
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((res) => (
              <div
                key={res.id}
                className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
                      {res.category}
                    </span>
                    <span className="font-mono text-base font-bold text-[#DC2626] tabular-nums">
                      {res.number}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-slate-900">
                    {res.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {res.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 text-xs">
                  <a
                    href={res.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900"
                  >
                    <span>{res.sourceLabel}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={`tel:${res.number}`}
                    className="font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                  >
                    Call {res.number}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Screen-reader clipboard status announcement */}
      <p role="status" aria-live="polite" className="sr-only">
        {copiedKey ? "Copied to clipboard" : ""}
      </p>

      {/* Sticky Export Toolbar */}
      <div className="no-print fixed bottom-16 md:bottom-5 inset-x-4 md:left-0 md:right-0 z-30 flex justify-center pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white/95 backdrop-blur px-3 py-2 shadow-lg">
          <button
            type="button"
            onClick={async () => {
              try {
                if (typeof navigator !== "undefined" && navigator.share) {
                  await navigator.share({
                    title: incident.title,
                    text: summaryExportText,
                  });
                } else {
                  await handleCopy(summaryExportText, "share");
                }
              } catch {
                // Ignore cancelled share sheets
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => handleCopy(summaryExportText, "summary")}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {copiedKey === "summary" ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </button>
          <Link
            href="/fusion"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1220] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors"
          >
            <GitMerge className="h-3.5 w-3.5" />
            <span>Fuse Reports</span>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}

export default function IncidentReportPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F7F9] p-6">
          <div className="max-w-5xl mx-auto space-y-4">
            <div className="h-28 rounded-xl skeleton" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="h-44 rounded-xl skeleton" />
              <div className="h-44 rounded-xl skeleton" />
              <div className="h-44 rounded-xl skeleton" />
            </div>
          </div>
        </div>
      }
    >
      <IncidentReportContent />
    </Suspense>
  );
}
