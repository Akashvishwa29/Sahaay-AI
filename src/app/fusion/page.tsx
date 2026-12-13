"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GitMerge,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Loader2,
  ArrowRight,
  MapPin,
  ShieldAlert,
  ExternalLink,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { UrgencyBadge } from "@/components/UrgencyBadge";
import {
  generateIncidentId,
  loadIncidents,
  saveIncident,
} from "@/lib/store";
import type { FusionAnalysis, IncidentReport } from "@/lib/types";

export default function FusionWorkspacePage() {
  const router = useRouter();
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [fusionResult, setFusionResult] = useState<FusionAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const list = loadIncidents();
      setIncidents(list);
      // Pre-select the two correlated smoke reports for an immediately meaningful graph
      const hasPair =
        list.some((i) => i.id === "INC-2401") &&
        list.some((i) => i.id === "INC-2404");
      if (hasPair) {
        setSelectedIds(["INC-2401", "INC-2404"]);
      } else if (list.length >= 2) {
        setSelectedIds([list[0].id, list[1].id]);
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const selectedReports = useMemo(
    () => incidents.filter((i) => selectedIds.includes(i.id)),
    [incidents, selectedIds]
  );

  const inspectedReport = useMemo(
    () =>
      selectedReports.find((r) => r.id === inspectedNodeId) ??
      selectedReports[0] ??
      null,
    [selectedReports, inspectedNodeId]
  );

  const toggleSelect = (id: string) => {
    setErrorMsg(null);
    setFusionResult(null);
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 4
        ? [...prev, id]
        : prev
    );
  };

  const handleRunFusion = async () => {
    if (selectedReports.length < 2) {
      setErrorMsg("Select at least 2 source reports to run Incident Fusion.");
      return;
    }
    setErrorMsg(null);
    setIsComparing(true);
    try {
      const res = await fetch("/api/fusion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reports: selectedReports.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            urgency: r.urgency,
            locationLabel: r.locationLabel,
            createdAt: r.createdAt,
            rawDescription: r.rawDescription,
            userClaims: r.userClaims,
            observableEvidence: r.observableEvidence,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fusion comparison failed.");
      setFusionResult(data as FusionAnalysis);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not run Incident Fusion."
      );
    } finally {
      setIsComparing(false);
    }
  };

  const handleConfirmMerge = () => {
    if (!fusionResult || selectedReports.length < 2) return;
    const newId = generateIncidentId();
    const combinedModalities = Array.from(
      new Set(selectedReports.flatMap((r) => r.modalities))
    );
    const merged: IncidentReport = {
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
      coordinates: selectedReports[0].coordinates,
      language: selectedReports[0].language,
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

    saveIncident(merged);
    router.push(`/incidents/${newId}`);
  };

  // Compute SVG node coordinates for selected source reports
  const svgNodes = useMemo(() => {
    const count = selectedReports.length;
    const height = 300;
    return selectedReports.map((report, idx) => {
      const y =
        count === 1
          ? height / 2
          : count === 2
          ? idx === 0
            ? 84
            : 216
          : 50 + (idx * (height - 100)) / (count - 1);
      return { report, x: 24, y };
    });
  }, [selectedReports]);

  return (
    <AppShell
      breadcrumbs={[
        { label: "Command Center", href: "/dashboard" },
        { label: "Incident Fusion" },
      ]}
      title="Incident Fusion Workspace"
      subtitle="Semantically compare multiple reports, expose contradictions, and propose a unified incident without overwriting original evidence."
    >
      {/* Safety Rule Banner */}
      <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-start gap-3 text-xs sm:text-[13px] text-amber-950">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold">
            Correlation is not independent verification.
          </strong>{" "}
          Confirming a merge creates a linked unified record while preserving
          every original bystander report and evidence item verbatim.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 4 columns: Source Report Selector */}
        <section className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3.5 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Select Source Reports
            </h2>
            <span className="font-mono text-[11px] text-slate-500">
              {selectedIds.length}/4 selected
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[460px] overflow-y-auto">
            {incidents.map((inc) => {
              const checked = selectedIds.includes(inc.id);
              return (
                <div
                  key={inc.id}
                  className={`relative p-4 transition-colors ${
                    checked
                      ? "bg-[#EFF6FF]/60 border-l-2 border-l-[#1D4ED8]"
                      : "hover:bg-slate-50 border-l-2 border-l-transparent"
                  }`}
                >
                  <input
                    type="checkbox"
                    aria-label={`Select ${inc.id}: ${inc.title}`}
                    checked={checked}
                    disabled={!checked && selectedIds.length >= 4}
                    onChange={() => toggleSelect(inc.id)}
                    className="absolute inset-0 h-full w-full appearance-none rounded-none cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700"
                  />
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] font-semibold text-slate-600">
                      {inc.id}
                    </span>
                    <UrgencyBadge urgency={inc.urgency} />
                  </div>
                  <p className="text-[13px] font-semibold text-slate-900 leading-snug">
                    {inc.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{inc.locationLabel}</span>
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      {inc.category}
                    </span>
                    <Link
                      href={`/incidents/${inc.id}`}
                      className="relative text-[11px] font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-0.5"
                    >
                      Inspect <ExternalLink className="h-2.5 w-2.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 border-t border-slate-200 bg-slate-50/70">
            <button
              type="button"
              onClick={handleRunFusion}
              disabled={isComparing || selectedReports.length < 2}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1220] hover:bg-[#1E293B] disabled:opacity-60 px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              {isComparing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Comparing Reports…</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Run Semantic Comparison</span>
                </>
              )}
            </button>
            {errorMsg && (
              <p className="mt-2 text-xs text-red-600">{errorMsg}</p>
            )}
          </div>
        </section>

        {/* Right 8 columns: Interactive SVG Node Graph & Comparison Output */}
        <section className="lg:col-span-8 space-y-6">
          {/* Connected Node SVG Visualization */}
          <div className="rounded-xl border border-slate-200 bg-[#0B1220] p-4 sm:p-5 overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-slate-300">
                <GitMerge className="h-4 w-4 text-teal-400" />
                <span>Correlation Graph</span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {fusionResult
                  ? fusionResult.analysisMode === "live_gemini"
                    ? "GEMINI COMPARISON"
                    : "SIMULATED FALLBACK"
                  : "AWAITING COMPARISON"}
              </span>
            </div>

            {selectedReports.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-slate-400">
                Select two or more reports on the left to visualize connections.
              </div>
            ) : (
              <svg
                viewBox="0 0 640 300"
                className="w-full h-auto"
                role="group"
                aria-label="SVG graph connecting selected emergency reports to a Proposed Unified Incident node"
              >
                {/* Bezier connectors */}
                {svgNodes.map(({ report, y }, idx) => {
                  const strokeColor =
                    idx % 2 === 0 ? "#0D9488" : "#D97706";
                  return (
                    <g key={`link-${report.id}`}>
                      <path
                        d={`M 234 ${y} C 300 ${y}, 305 150, 368 150`}
                        fill="none"
                        stroke="#334155"
                        strokeWidth="2"
                      />
                      <path
                        d={`M 234 ${y} C 300 ${y}, 305 150, 368 150`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="2"
                        strokeDasharray="6 8"
                        className="animate-dash-flow"
                      />
                    </g>
                  );
                })}

                {/* Source Report Nodes (Clickable to inspect original evidence) */}
                {svgNodes.map(({ report, x, y }) => {
                  const truncatedTitle =
                    report.title.length > 26
                      ? `${report.title.slice(0, 24)}…`
                      : report.title;
                  const isInspected = inspectedReport?.id === report.id;
                  return (
                    <g
                      key={report.id}
                      transform={`translate(${x}, ${y - 36})`}
                      onClick={() => setInspectedNodeId(report.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${report.id} • ${report.urgency} ${truncatedTitle} ${report.modalities.join(" + ").toUpperCase()} • click to inspect`}
                      aria-pressed={isInspected}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setInspectedNodeId(report.id);
                        }
                      }}
                    >
                      <rect
                        width="210"
                        height="72"
                        rx="8"
                        fill={isInspected ? "#162238" : "#111A2E"}
                        stroke={isInspected ? "#38BDF8" : "#334155"}
                        strokeWidth={isInspected ? "2" : "1.2"}
                      />
                      <text
                        x="14"
                        y="22"
                        className="fill-teal-300"
                        style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 600 }}
                      >
                        {report.id} • {report.urgency}
                      </text>
                      <text
                        x="14"
                        y="41"
                        className="fill-white"
                        style={{ fontSize: "11.5px", fontWeight: 600 }}
                      >
                        {truncatedTitle}
                      </text>
                      <text
                        x="14"
                        y="57"
                        className="fill-slate-400"
                        style={{ fontSize: "9.5px" }}
                      >
                        {report.modalities.join(" + ").toUpperCase()} • click to inspect
                      </text>
                    </g>
                  );
                })}

                {/* Proposed Unified Incident Node */}
                <g transform="translate(368, 66)">
                  <rect
                    width="248"
                    height="168"
                    rx="10"
                    fill="#111A2E"
                    stroke={fusionResult ? "#0D9488" : "#475569"}
                    strokeWidth="1.6"
                  />
                  <rect
                    width="248"
                    height="32"
                    rx="10"
                    fill="#1E293B"
                  />
                  <text
                    x="14"
                    y="20"
                    className="fill-white"
                    style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 600 }}
                  >
                    PROPOSED UNIFIED INCIDENT
                  </text>
                  {fusionResult ? (
                    <>
                      <text
                        x="14"
                        y="54"
                        className="fill-teal-300"
                        style={{ fontSize: "10px", fontWeight: 600 }}
                      >
                        {fusionResult.commonClaims.length} COMMON CLAIMS
                      </text>
                      <text
                        x="14"
                        y="76"
                        className="fill-amber-300"
                        style={{ fontSize: "10px", fontWeight: 600 }}
                      >
                        {fusionResult.contradictions.length} CONTRADICTIONS FLAGGED
                      </text>
                      <text
                        x="14"
                        y="98"
                        className="fill-slate-300"
                        style={{ fontSize: "10px" }}
                      >
                        Urgency: {fusionResult.urgency}
                      </text>
                      <text
                        x="14"
                        y="122"
                        className="fill-slate-400"
                        style={{ fontSize: "9.5px" }}
                      >
                        Ready to confirm merge.
                      </text>
                    </>
                  ) : (
                    <>
                      <text
                        x="14"
                        y="72"
                        className="fill-slate-300"
                        style={{ fontSize: "11px" }}
                      >
                        {selectedReports.length} source reports linked
                      </text>
                      <text
                        x="14"
                        y="94"
                        className="fill-slate-400"
                        style={{ fontSize: "10px" }}
                      >
                        Click &ldquo;Run Semantic Comparison&rdquo;
                      </text>
                      <text
                        x="14"
                        y="112"
                        className="fill-slate-400"
                        style={{ fontSize: "10px" }}
                      >
                        to inspect overlaps &amp; conflicts.
                      </text>
                    </>
                  )}
                  <text
                    x="14"
                    y="153"
                    className="fill-slate-500"
                    style={{ fontSize: "8.5px", fontFamily: "monospace" }}
                  >
                    GEMINI 3.5 FLASH-LITE • CORRELATION ≠ FACT
                  </text>
                </g>
              </svg>
            )}

            {/* Graph Legend & Selected Node Original Evidence Inspector */}
            {inspectedReport && (
              <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-slate-400">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                      Agreement
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                      Contradiction
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#D97706]" />
                      Uncertainty
                    </span>
                  </div>
                  <span className="text-sky-300">
                    Inspecting {inspectedReport.id}
                  </span>
                </div>

                <div className="rounded-lg border border-slate-700/80 bg-[#111A2E] p-3.5 text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      {inspectedReport.title}
                    </span>
                    <Link
                      href={`/incidents/${inspectedReport.id}`}
                      className="text-sky-300 hover:underline font-mono text-[11px] inline-flex items-center gap-1"
                    >
                      Open full report <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    &ldquo;{inspectedReport.rawDescription}&rdquo;
                  </p>
                  <p className="text-[11px] font-mono text-slate-400">
                    Location: {inspectedReport.locationLabel} • Evidence items:{" "}
                    {inspectedReport.evidenceItems.length}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Semantic Comparison Details */}
          {fusionResult && (
            <div className="space-y-5 animate-fade-up">
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <UrgencyBadge urgency={fusionResult.urgency} size="md" />
                    <span className="font-mono text-xs text-slate-500">
                      {fusionResult.unifiedCategory}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleConfirmMerge}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <GitMerge className="h-3.5 w-3.5" />
                    <span>Confirm Merge &amp; Open Report</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {fusionResult.unifiedTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {fusionResult.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] mb-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                    <span>Common Claims</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    {fusionResult.commonClaims.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#991B1B] mb-2.5">
                    <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
                    <span>Contradictions</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-800 leading-relaxed">
                    {fusionResult.contradictions.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#92400E] mb-2.5">
                    <HelpCircle className="h-4 w-4 text-[#D97706]" />
                    <span>Missing Info</span>
                  </div>
                  <ul className="space-y-2 text-xs text-slate-800 leading-relaxed">
                    {fusionResult.missingInformation.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
