"use client";

import React, { useState } from "react";
import {
  FileText,
  Image as ImageIcon,
  MonitorSmartphone,
  Mic,
  Radio,
} from "lucide-react";

interface SignalNode {
  id: string;
  label: string;
  type: "text" | "image" | "screenshot" | "audio";
  time: string;
  excerpt: string;
  classification: "CLAIM" | "OBSERVABLE" | "AUDIO";
  color: string;
  x: number;
  y: number;
}

const SIGNAL_NODES: SignalNode[] = [
  {
    id: "sig-text",
    label: "Text Report",
    type: "text",
    time: "09:12:04",
    excerpt:
      "“Dark smoke from 3rd floor above pharmacy on 12th Main. Possible 2 workers in back room.”",
    classification: "CLAIM",
    color: "#60A5FA",
    x: 92,
    y: 92,
  },
  {
    id: "sig-photo",
    label: "Scene Photo",
    type: "image",
    time: "09:12:41",
    excerpt:
      "Attached facade frame shows heavy grey-black plume near 3rd-floor ventilation grille.",
    classification: "OBSERVABLE",
    color: "#2DD4BF",
    x: 112,
    y: 256,
  },
  {
    id: "sig-screen",
    label: "Map Screenshot",
    type: "screenshot",
    time: "09:13:18",
    excerpt:
      "Dropped pin anchored to Indiranagar 12th Main / Sector 4 commercial block.",
    classification: "OBSERVABLE",
    color: "#818CF8",
    x: 540,
    y: 96,
  },
  {
    id: "sig-audio",
    label: "Voice Memo",
    type: "audio",
    time: "09:13:52",
    excerpt:
      "“Burning plastic smell across the road. No flames yet, no fire truck arrived.”",
    classification: "AUDIO",
    color: "#F87171",
    x: 526,
    y: 262,
  },
];

function NodeIcon({ type }: { type: SignalNode["type"] }) {
  if (type === "image") return <ImageIcon className="h-3.5 w-3.5" />;
  if (type === "screenshot") return <MonitorSmartphone className="h-3.5 w-3.5" />;
  if (type === "audio") return <Mic className="h-3.5 w-3.5" />;
  return <FileText className="h-3.5 w-3.5" />;
}

export function HeroIntelDiagram() {
  const [activeId, setActiveId] = useState<string>(SIGNAL_NODES[0].id);
  const active =
    SIGNAL_NODES.find((n) => n.id === activeId) ?? SIGNAL_NODES[0];

  return (
    <div className="relative rounded-2xl border border-slate-800 bg-[#0B1220] text-white overflow-hidden shadow-2xl shadow-slate-950/25">
      {/* Top command bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800/90 bg-[#0F172A]/90">
        <div className="flex items-center gap-2 min-w-0">
          <Radio className="h-3.5 w-3.5 text-red-400 shrink-0 animate-pulse" />
          <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-slate-300 truncate">
            Geospatial Signal Fusion
          </span>
        </div>
        <span className="font-mono text-[9.5px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-400/25 shrink-0">
          SIMULATED TELEMETRY
        </span>
      </div>

      {/* Interactive SVG Geospatial Radar */}
      <div className="relative">
        <svg
          viewBox="0 0 640 356"
          className="w-full h-auto block"
          role="group"
          aria-label="Interactive emergency intelligence radar connecting text, photo, screenshot, and voice signals into the Sahaay Gemini 3.5 Flash-Lite core."
        >
          <defs>
            <pattern
              id="heroGeoGrid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#1E293B"
                strokeWidth="0.7"
              />
            </pattern>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#0D9488" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="640" height="356" fill="#0B1220" />
          <rect width="640" height="356" fill="url(#heroGeoGrid)" />

          {/* Subtle lat/lng coordinate hairlines */}
          <text
            x="16"
            y="22"
            className="fill-slate-600"
            style={{ fontSize: "9px", fontFamily: "monospace" }}
          >
            12.9716° N
          </text>
          <text
            x="558"
            y="22"
            className="fill-slate-600"
            style={{ fontSize: "9px", fontFamily: "monospace" }}
          >
            77.6412° E
          </text>
          <text
            x="16"
            y="344"
            className="fill-slate-600"
            style={{ fontSize: "9px", fontFamily: "monospace" }}
          >
            SECTOR 4 • CORRELATION ≠ VERIFICATION
          </text>

          {/* Glow & Radar Rings centered at (320, 178) */}
          <circle cx="320" cy="178" r="158" fill="url(#coreGlow)" />
          <circle
            cx="320"
            cy="178"
            r="68"
            fill="none"
            stroke="#1E293B"
            strokeWidth="1"
          />
          <circle
            cx="320"
            cy="178"
            r="114"
            fill="none"
            stroke="#1E293B"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="320"
            cy="178"
            r="160"
            fill="none"
            stroke="#1E293B"
            strokeWidth="0.9"
          />

          {/* Subtle rotating sweep arm */}
          <g className="animate-radar-sweep" style={{ transformOrigin: "320px 178px" }}>
            <line
              x1="320"
              y1="178"
              x2="320"
              y2="24"
              stroke="#38BDF8"
              strokeWidth="1"
              opacity="0.28"
            />
          </g>

          {/* Animated signal connectors */}
          {SIGNAL_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g key={`conn-${node.id}`}>
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={320}
                  y2={178}
                  stroke={isSelected ? node.color : "#334155"}
                  strokeWidth={isSelected ? 1.8 : 1.1}
                  opacity={isSelected ? 0.9 : 0.6}
                />
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={320}
                  y2={178}
                  stroke={node.color}
                  strokeWidth="1.6"
                  strokeDasharray="5 11"
                  className="animate-dash-flow"
                  opacity={isSelected ? 1 : 0.55}
                />
              </g>
            );
          })}

          {/* Central Sahaay / Gemini Intelligence Core */}
          <g transform="translate(320, 178)">
            <circle
              r="38"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="1.4"
            />
            <circle
              r="38"
              fill="none"
              stroke="#DC2626"
              strokeWidth="1"
              opacity="0.35"
              className="animate-pulse-ring"
            />
            <circle r="10" fill="#DC2626" opacity="0.2" />
            <circle r="4.5" fill="#DC2626" />
            <text
              y="22"
              textAnchor="middle"
              className="fill-white"
              style={{ fontSize: "9px", fontFamily: "monospace", fontWeight: 700, letterSpacing: "0.08em" }}
            >
              SAHAAY
            </text>
            <text
              y="55"
              textAnchor="middle"
              className="fill-slate-400"
              style={{ fontSize: "8.5px", fontFamily: "monospace" }}
            >
              GEMINI 3.5 FLASH-LITE
            </text>
          </g>

          {/* Interactive Report Nodes */}
          {SIGNAL_NODES.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => setActiveId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${node.label} ${node.time} IST`}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(node.id);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    r="24"
                    fill={node.color}
                    opacity="0.16"
                  />
                )}
                <rect
                  x="-62"
                  y="-22"
                  width="124"
                  height="44"
                  rx="8"
                  fill={isSelected ? "#162238" : "#0F172A"}
                  stroke={isSelected ? node.color : "#334155"}
                  strokeWidth={isSelected ? "1.6" : "1.1"}
                />
                <circle cx="-46" cy="0" r="4" fill={node.color} />
                <text
                  x="-35"
                  y="-4"
                  className="fill-white"
                  style={{ fontSize: "10.5px", fontWeight: 600 }}
                >
                  {node.label}
                </text>
                <text
                  x="-35"
                  y="11"
                  className="fill-slate-400"
                  style={{ fontSize: "8.5px", fontFamily: "monospace" }}
                >
                  {node.time} IST
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live clickable node inspector inside first viewport */}
      <div className="border-t border-slate-800 bg-[#0F172A] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <span
            className="mt-0.5 h-7 w-7 rounded-md flex items-center justify-center shrink-0 border border-slate-700 bg-slate-800"
            style={{ color: active.color }}
          >
            <NodeIcon type={active.type} />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">
                {active.label}
              </span>
              <span className="font-mono text-[9.5px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {active.classification}
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] text-slate-300 leading-snug">
              {active.excerpt}
            </p>
          </div>
        </div>
        <span className="font-mono text-[9.5px] text-slate-400 shrink-0 hidden sm:inline">
          Click nodes
        </span>
      </div>
    </div>
  );
}
