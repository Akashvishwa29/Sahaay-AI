"use client";

import React, { useState } from "react";

interface SignalMarker {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  color: "#E34444" | "#8BB8E8";
}

const SIGNALS: SignalMarker[] = [
  {
    id: "sig-mum",
    label: "112 · Fire Alert",
    sub: "Simulated signal",
    x: 288,
    y: 196,
    color: "#E34444",
  },
  {
    id: "sig-blr",
    label: "Medical Triage",
    sub: "Simulated signal",
    x: 316,
    y: 256,
    color: "#E34444",
  },
  {
    id: "sig-del",
    label: "Incident Fusion",
    sub: "2 linked reports",
    x: 310,
    y: 146,
    color: "#8BB8E8",
  },
  {
    id: "sig-hyd",
    label: "Voice Stream",
    sub: "Hindi & English",
    x: 222,
    y: 162,
    color: "#8BB8E8",
  },
];

export function HeroGlobe() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [activeId, setActiveId] = useState<string>("sig-del");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[540px] mx-auto select-none"
    >
      {/* Subtle ambient glow behind globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-[#8BB8E8]/10 blur-3xl"
      />

      <div
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: "transform 220ms ease-out",
        }}
      >
        <svg
          viewBox="0 0 560 440"
          className="w-full h-auto block"
          role="img"
          aria-label="Animated emergency intelligence globe showing simulated global and regional emergency signals connected by dashed orbital paths."
        >
          <defs>
            <radialGradient id="globeSphere" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#1D3354" />
              <stop offset="55%" stopColor="#101E34" />
              <stop offset="100%" stopColor="#09111F" />
            </radialGradient>
            <clipPath id="globeClip">
              <circle cx="280" cy="218" r="152" />
            </clipPath>
          </defs>

          {/* Outer animated orbital rings */}
          <ellipse
            cx="280"
            cy="218"
            rx="212"
            ry="82"
            transform="rotate(-18 280 218)"
            fill="none"
            stroke="#8BB8E8"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />
          <ellipse
            cx="280"
            cy="218"
            rx="196"
            ry="118"
            transform="rotate(24 280 218)"
            fill="none"
            stroke="#E34444"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="3 8"
            className="animate-dash-flow"
          />

          {/* Main Globe Sphere */}
          <circle
            cx="280"
            cy="218"
            r="152"
            fill="url(#globeSphere)"
            stroke="#2B446B"
            strokeWidth="1.2"
          />

          {/* Clipped Grid + Recognizable Continent Silhouettes */}
          <g clipPath="url(#globeClip)">
            {/* Latitude parallels */}
            {[-95, -48, 0, 48, 95].map((dy) => (
              <ellipse
                key={dy}
                cx="280"
                cy={218 + dy}
                rx={Math.sqrt(Math.max(10, 152 * 152 - dy * dy))}
                ry={Math.max(8, Math.sqrt(Math.max(10, 152 * 152 - dy * dy)) * 0.22)}
                fill="none"
                stroke="#8BB8E8"
                strokeOpacity="0.14"
                strokeWidth="0.9"
              />
            ))}
            {/* Longitude meridians */}
            {[42, 88, 126].map((rx) => (
              <ellipse
                key={rx}
                cx="280"
                cy="218"
                rx={rx}
                ry="152"
                fill="none"
                stroke="#8BB8E8"
                strokeOpacity="0.14"
                strokeWidth="0.9"
              />
            ))}
            <line
              x1="280"
              y1="66"
              x2="280"
              y2="370"
              stroke="#8BB8E8"
              strokeOpacity="0.14"
              strokeWidth="0.9"
            />

            {/* Simplified stylized Europe / Africa / Asia / India silhouettes */}
            <path
              d="M158 148 L184 128 L228 118 L248 134 L224 156 L196 164 L166 166 Z"
              fill="#1E3557"
              stroke="#8BB8E8"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <path
              d="M172 182 L212 178 L234 202 L226 248 L210 296 L186 286 L172 246 L158 214 Z"
              fill="#1E3557"
              stroke="#8BB8E8"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <path
              d="M244 114 L318 96 L384 112 L408 146 L392 178 L354 186 L332 214 L306 254 L288 212 L272 184 L244 166 Z"
              fill="#233E66"
              stroke="#8BB8E8"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
            {/* Highlighted South Asia / India landmass */}
            <path
              d="M286 154 L322 146 L334 176 L316 232 L298 242 L286 204 Z"
              fill="#2C4E7D"
              stroke="#8BB8E8"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            {/* Australia edge */}
            <path
              d="M366 268 L412 258 L428 286 L404 316 L364 302 Z"
              fill="#1E3557"
              stroke="#8BB8E8"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
          </g>

          {/* Dashed arc connections between signals */}
          <path
            d="M 222 162 Q 262 114 310 146"
            fill="none"
            stroke="#8BB8E8"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <path
            d="M 310 146 Q 272 170 288 196"
            fill="none"
            stroke="#E34444"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />
          <path
            d="M 288 196 Q 324 222 316 256"
            fill="none"
            stroke="#E34444"
            strokeWidth="1.5"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />
          <path
            d="M 222 162 Q 252 230 316 256"
            fill="none"
            stroke="#8BB8E8"
            strokeWidth="1.1"
            strokeOpacity="0.55"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />

          {/* Pulsating Signal Markers */}
          {SIGNALS.map((sig) => {
            const isActive = activeId === sig.id;
            return (
              <g
                key={sig.id}
                transform={`translate(${sig.x}, ${sig.y})`}
                onClick={() => setActiveId(sig.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${sig.label}: ${sig.sub}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(sig.id);
                  }
                }}
              >
                <circle
                  r={isActive ? 16 : 12}
                  fill={sig.color}
                  opacity="0.22"
                  className="animate-pulse-ring"
                />
                <circle
                  r="5.5"
                  fill={sig.color}
                  stroke="#0C1627"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}

          {/* Floating Intelligence Callout Labels */}
          <g transform="translate(344, 108)">
            <rect
              width="136"
              height="42"
              rx="7"
              fill="#111F36"
              fillOpacity="0.94"
              stroke="#2C446B"
              strokeWidth="1"
            />
            <circle cx="14" cy="15" r="3.5" fill="#8BB8E8" />
            <text
              x="24"
              y="18"
              fill="#FFFFFF"
              style={{ fontSize: "10.5px", fontWeight: 600 }}
            >
              Incident Fusion
            </text>
            <text
              x="14"
              y="32"
              fill="#8BB8E8"
              style={{ fontSize: "9px", fontFamily: "monospace" }}
            >
              2 linked · simulated
            </text>
          </g>

          <g transform="translate(46, 126)">
            <rect
              width="134"
              height="42"
              rx="7"
              fill="#111F36"
              fillOpacity="0.94"
              stroke="#2C446B"
              strokeWidth="1"
            />
            <circle cx="14" cy="15" r="3.5" fill="#E34444" />
            <text
              x="24"
              y="18"
              fill="#FFFFFF"
              style={{ fontSize: "10.5px", fontWeight: 600 }}
            >
              Active Signal
            </text>
            <text
              x="14"
              y="32"
              fill="#94A3B8"
              style={{ fontSize: "9px", fontFamily: "monospace" }}
            >
              Triage · 112 ready
            </text>
          </g>

          <g transform="translate(338, 266)">
            <rect
              width="146"
              height="42"
              rx="7"
              fill="#111F36"
              fillOpacity="0.94"
              stroke="#2C446B"
              strokeWidth="1"
            />
            <circle cx="14" cy="15" r="3.5" fill="#F59E0B" />
            <text
              x="24"
              y="18"
              fill="#FFFFFF"
              style={{ fontSize: "10.5px", fontWeight: 600 }}
            >
              Claims ≠ Verified
            </text>
            <text
              x="14"
              y="32"
              fill="#94A3B8"
              style={{ fontSize: "9px", fontFamily: "monospace" }}
            >
              Epistemic separation
            </text>
          </g>
        </svg>
      </div>

      {/* Clear simulated signal caption */}
      <div className="mt-1 flex items-center justify-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.12em] text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E34444] animate-pulse" />
        <span>Simulated signals · Interactive globe preview</span>
      </div>
    </div>
  );
}
