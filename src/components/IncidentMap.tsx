"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Crosshair } from "lucide-react";
import type { IncidentReport, UrgencyLevel } from "@/lib/types";
import { UrgencyBadge } from "./UrgencyBadge";
import { formatRelativeTime } from "@/lib/store";

interface IncidentMapProps {
  incidents: IncidentReport[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const PIN_COLOR: Record<UrgencyLevel, string> = {
  CRITICAL: "#DC2626",
  HIGH: "#EA580C",
  MODERATE: "#D97706",
  LOW: "#0D9488",
};

export function IncidentMap({
  incidents,
  selectedId,
  onSelect,
}: IncidentMapProps) {
  const selected =
    incidents.find((i) => i.id === selectedId) ?? incidents[0] ?? null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col">
      {/* Map top chrome */}
      <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
        <div className="flex items-center gap-2 min-w-0">
          <Crosshair className="h-4 w-4 text-slate-600 shrink-0" />
          <h2 className="text-sm font-semibold text-slate-900">
            Metro Incident Sector Map
          </h2>
          <span className="hidden sm:inline-flex font-mono text-[10px] px-1.5 py-0.5 rounded border border-amber-200 bg-amber-50 text-amber-800">
            SIMULATED COORDS
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-600 shrink-0">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#DC2626]" /> Critical
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" /> High
          </span>
          <span className="inline-flex items-center gap-1 hidden sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" /> Mod
          </span>
        </div>
      </div>

      {/* Interactive SVG Geospatial Grid */}
      <div className="relative bg-[#F1F5F9] overflow-hidden">
        <svg
          viewBox="0 0 800 420"
          className="w-full h-[300px] sm:h-[340px] block"
          role="group"
          aria-label="Interactive incident sector map showing active emergency pins"
        >
          {/* Base city grid blocks */}
          <defs>
            <pattern
              id="mapGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="800" height="420" fill="#F8FAFC" />
          <rect width="800" height="420" fill="url(#mapGrid)" />

          {/* Stylized arterial roads & zones */}
          <path
            d="M 0 155 C 220 140, 380 180, 800 132"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 0 155 C 220 140, 380 180, 800 132"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 270 0 C 295 150, 340 240, 390 420"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="8"
          />
          <path
            d="M 270 0 C 295 150, 340 240, 390 420"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.5"
          />
          <path
            d="M 555 0 C 520 150, 495 270, 540 420"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="7"
          />
          <path
            d="M 555 0 C 520 150, 495 270, 540 420"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <path
            d="M 0 305 C 250 280, 530 330, 800 285"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="5"
          />

          {/* Green zone blocks */}
          <rect x="60" y="54" width="120" height="72" rx="8" fill="#ECFDF5" opacity="0.8" />
          <rect x="600" y="210" width="145" height="62" rx="8" fill="#ECFDF5" opacity="0.7" />
          <text x="80" y="96" className="fill-emerald-700/50" style={{ fontSize: "10px", fontFamily: "monospace" }}>
            SECTOR 2 PARK
          </text>
          <text x="415" y="110" className="fill-slate-400" style={{ fontSize: "10px", fontFamily: "monospace" }}>
            CENTRAL ARTERIAL
          </text>
          <text x="615" y="244" className="fill-emerald-700/50" style={{ fontSize: "10px", fontFamily: "monospace" }}>
            EAST RESERVE
          </text>

          {/* Correlation connector line between INC-2401 & INC-2404 if both present */}
          {(() => {
            const a = incidents.find((i) => i.id === "INC-2401");
            const b = incidents.find((i) => i.id === "INC-2404");
            if (!a || !b) return null;
            return (
              <line
                x1={(a.coordinates.x / 100) * 800}
                y1={(a.coordinates.y / 100) * 420}
                x2={(b.coordinates.x / 100) * 800}
                y2={(b.coordinates.y / 100) * 420}
                stroke="#0D9488"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            );
          })()}

          {/* Incident Pins */}
          {incidents.map((inc) => {
            const cx = Math.max(40, Math.min(760, (inc.coordinates.x / 100) * 800));
            const cy = Math.max(36, Math.min(384, (inc.coordinates.y / 100) * 420));
            const color = PIN_COLOR[inc.urgency];
            const isSelected = selected?.id === inc.id;

            return (
              <g
                key={inc.id}
                transform={`translate(${cx}, ${cy})`}
                onClick={() => onSelect(inc.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select incident ${inc.id}: ${inc.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(inc.id);
                  }
                }}
              >
                {inc.urgency === "CRITICAL" && (
                  <circle
                    r="18"
                    fill={color}
                    opacity="0.22"
                    className="animate-pulse-ring"
                  />
                )}
                {isSelected && (
                  <circle
                    r="17"
                    fill="none"
                    stroke="#0B1220"
                    strokeWidth="2"
                  />
                )}
                <circle r="10" fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
                <text
                  y={inc.id === "INC-2404" ? "26" : "-16"}
                  textAnchor="middle"
                  className="fill-slate-800"
                  style={{
                    fontSize: "9.5px",
                    fontFamily: "monospace",
                    fontWeight: 700,
                  }}
                >
                  {inc.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Incident Quick Inspector */}
      {selected && (
        <div className="p-4 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-500">
                {selected.id}
              </span>
              <UrgencyBadge urgency={selected.urgency} />
              <span className="text-xs text-slate-500 tabular-nums">
                {formatRelativeTime(selected.createdAt)} IST
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-900 truncate">
              {selected.title}
            </p>
            <p className="text-xs text-slate-600 inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{selected.locationLabel}</span>
            </p>
          </div>
          <Link
            href={`/incidents/${selected.id}`}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#0B1220] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors"
          >
            <span>Inspect Report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
