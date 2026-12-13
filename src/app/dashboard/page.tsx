"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Clock,
  GitMerge,
  HelpCircle,
  PhoneCall,
  PlusCircle,
  RotateCcw,
  ArrowRight,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { IncidentMap } from "@/components/IncidentMap";
import { ModalityChip, UrgencyBadge } from "@/components/UrgencyBadge";
import {
  formatRelativeTime,
  loadIncidents,
  resetDemoData,
} from "@/lib/store";
import { VERIFIED_RESOURCES } from "@/lib/resources";
import type { IncidentReport, UrgencyLevel } from "@/lib/types";

export default function DashboardPage() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterUrgency, setFilterUrgency] = useState<UrgencyLevel | "ALL">("ALL");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const list = loadIncidents();
      setIncidents(list);
      setSelectedId(list[0]?.id ?? null);
      setLoaded(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const filtered = useMemo(() => {
    if (filterUrgency === "ALL") return incidents;
    return incidents.filter((i) => i.urgency === filterUrgency);
  }, [incidents, filterUrgency]);

  const stats = useMemo(() => {
    const critical = incidents.filter((i) => i.urgency === "CRITICAL").length;
    const high = incidents.filter((i) => i.urgency === "HIGH").length;
    const moderate = incidents.filter((i) => i.urgency === "MODERATE").length;
    const low = incidents.filter((i) => i.urgency === "LOW").length;
    const missingTotal = incidents.reduce(
      (acc, i) => acc + i.missingInformation.length,
      0
    );
    const fused = incidents.filter((i) => (i.fusedFromIds?.length ?? 0) > 0).length;
    return {
      total: incidents.length,
      critical,
      high,
      moderate,
      low,
      missingTotal,
      fused,
    };
  }, [incidents]);

  const handleReset = () => {
    const fresh = resetDemoData();
    setIncidents(fresh);
    setSelectedId(fresh[0]?.id ?? null);
    setFilterUrgency("ALL");
  };

  return (
    <AppShell
      breadcrumbs={[{ label: "Command Center" }]}
      title="Emergency Command Center"
      subtitle="Live operational overview of stored multimodal reports, urgency distribution, and correlated evidence."
      headerActions={
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
          title="Restore default simulated demo records"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Demo</span>
        </button>
      }
    >
      {/* Data transparency strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-900">
        <span>
          <strong>Data provenance:</strong> Baseline records are{" "}
          <span className="font-mono font-semibold">SIMULATED</span> demo
          incidents stored locally in your browser. New reports you submit
          appear immediately alongside them.
        </span>
        <Link
          href="/fusion"
          className="inline-flex items-center gap-1 font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
        >
          <span>Compare in Incident Fusion</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Compact Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Stored Incidents</span>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {loaded ? stats.total : "—"}
          </p>
        </div>
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
          <div className="flex items-center justify-between text-xs text-[#991B1B]">
            <span>Critical Priority</span>
            <AlertTriangle className="h-4 w-4 text-[#DC2626]" />
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#B91C1C] tabular-nums">
            {loaded ? stats.critical : "—"}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Open Info Gaps</span>
            <HelpCircle className="h-4 w-4 text-[#D97706]" />
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {loaded ? stats.missingTotal : "—"}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Fused Incidents</span>
            <GitMerge className="h-4 w-4 text-[#0D9488]" />
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {loaded ? stats.fused : "—"}
          </p>
        </div>
      </div>

      {/* Asymmetric 12-column Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 columns: Interactive Incident Map + Urgency Distribution */}
        <div className="lg:col-span-8 space-y-6">
          <IncidentMap
            incidents={filtered}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          {/* Urgency Distribution */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Urgency Distribution
              </h2>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                N = {stats.total} stored
              </span>
            </div>

            <div className="space-y-3">
              {[
                { label: "CRITICAL", count: stats.critical, color: "bg-[#DC2626]" },
                { label: "HIGH", count: stats.high, color: "bg-[#EA580C]" },
                { label: "MODERATE", count: stats.moderate, color: "bg-[#D97706]" },
                { label: "LOW", count: stats.low, color: "bg-[#0D9488]" },
              ].map((row) => {
                const pct =
                  stats.total > 0 ? Math.round((row.count / stats.total) * 100) : 0;
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-medium text-slate-700">
                        {row.label}
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {row.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${row.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Verified Emergency Resources */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Verified Emergency Resources
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-slate-500">
                India ERSS
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {VERIFIED_RESOURCES.slice(0, 4).map((res) => (
                <div
                  key={res.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {res.name}
                    </p>
                    <a
                      href={res.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800"
                    >
                      <span>{res.sourceLabel}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                  <a
                    href={`tel:${res.number}`}
                    className="shrink-0 inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2.5 py-1.5 font-mono text-xs font-bold text-[#DC2626] hover:bg-red-50 hover:border-red-200 transition-colors"
                  >
                    <PhoneCall className="h-3 w-3" />
                    {res.number}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 columns: Recent Incident Timeline with expandable details */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
            <h2 className="text-sm font-semibold text-slate-900">
              Incident Timeline
            </h2>
            <div className="flex items-center gap-1" role="group" aria-label="Filter incidents by urgency">
              {(["ALL", "CRITICAL", "HIGH", "MODERATE"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setFilterUrgency(lvl)}
                  className={`px-2 py-1 rounded text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                    filterUrgency === lvl
                      ? "bg-[#0B1220] text-white"
                      : "text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {!loaded ? (
              <div className="p-5 space-y-4">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="space-y-2">
                    <div className="h-4 w-24 rounded skeleton" />
                    <div className="h-5 w-full rounded skeleton" />
                    <div className="h-3 w-2/3 rounded skeleton" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No incidents match this filter.
                </p>
                <button
                  type="button"
                  onClick={() => setFilterUrgency("ALL")}
                  className="mt-2 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  Show all incidents
                </button>
              </div>
            ) : (
              filtered.map((inc) => {
                const isSelected = selectedId === inc.id;
                return (
                  <div
                    key={inc.id}
                    onMouseEnter={() => setSelectedId(inc.id)}
                    className={`p-4 transition-colors ${
                      isSelected ? "bg-slate-50" : "bg-white hover:bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] font-semibold text-slate-500">
                          {inc.id}
                        </span>
                        <UrgencyBadge urgency={inc.urgency} />
                        {inc.fusedFromIds && inc.fusedFromIds.length > 0 && (
                          <span className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-teal-800">
                            <GitMerge className="h-2.5 w-2.5" />
                            FUSED
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-slate-600 tabular-nums shrink-0">
                        {formatRelativeTime(inc.createdAt)}
                      </span>
                    </div>

                    <Link
                      href={`/incidents/${inc.id}`}
                      className="block group"
                    >
                      <h3 className="text-[14px] font-semibold text-slate-900 group-hover:text-[#1D4ED8] transition-colors leading-snug">
                        {inc.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{inc.locationLabel}</span>
                      </p>
                    </Link>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {inc.modalities.map((m) => (
                          <ModalityChip key={m} modality={m} />
                        ))}
                        {inc.isSimulatedData && (
                          <span className="text-[10px] font-mono text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                            DEMO
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId((prev) =>
                              prev === inc.id ? null : inc.id
                            )
                          }
                          className="text-[11px] font-medium text-slate-500 hover:text-slate-900 inline-flex items-center gap-0.5 cursor-pointer"
                          aria-expanded={expandedId === inc.id}
                        >
                          <span>{expandedId === inc.id ? "Hide" : "Details"}</span>
                          {expandedId === inc.id ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )}
                        </button>
                        <Link
                          href={`/incidents/${inc.id}`}
                          className="text-xs font-semibold text-slate-700 hover:text-[#0B1220] inline-flex items-center gap-1"
                        >
                          <span>Report</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>

                    {expandedId === inc.id && (
                      <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-2 text-xs text-slate-600 animate-fade-up">
                        <p className="leading-relaxed">{inc.summary}</p>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <span className="font-mono text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                            {inc.missingInformation.length} open info gaps
                          </span>
                          <span className="font-mono text-slate-500">
                            Urgency score: {inc.urgencyScore}/100
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="p-4 border-t border-slate-200 bg-slate-50/70">
            <Link
              href="/report"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Report New Emergency</span>
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
