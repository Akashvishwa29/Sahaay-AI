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
    id: "sig-del",
    label: "Delhi · Fusion",
    sub: "2 linked reports",
    x: 274,
    y: 162,
    color: "#8BB8E8",
  },
  {
    id: "sig-mum",
    label: "Mumbai · 112",
    sub: "Simulated alert",
    x: 256,
    y: 222,
    color: "#E34444",
  },
  {
    id: "sig-blr",
    label: "Bengaluru · Med",
    sub: "Simulated alert",
    x: 276,
    y: 264,
    color: "#E34444",
  },
  {
    id: "sig-kol",
    label: "Kolkata · Relay",
    sub: "Hindi & English",
    x: 320,
    y: 204,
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
  const active = SIGNALS.find((s) => s.id === activeId) ?? SIGNALS[0];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[560px] mx-auto select-none"
    >
      {/* Cinematic atmospheric lighting halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 46% 42%, rgba(96,165,250,0.22) 0%, rgba(14,34,68,0.08) 46%, rgba(12,22,39,0) 72%)",
        }}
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
          aria-label="Glowing 3D Earth visualization centered on India with illuminated boundaries, orbital paths, and simulated emergency signals."
        >
          <defs>
            {/* Deep realistic ocean shading */}
            <radialGradient id="earthOcean3D" cx="34%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#1E4A84" />
              <stop offset="38%" stopColor="#102A52" />
              <stop offset="76%" stopColor="#091831" />
              <stop offset="100%" stopColor="#050C1A" />
            </radialGradient>

            {/* Atmospheric Fresnel rim */}
            <radialGradient id="earthAtmo" cx="50%" cy="50%" r="52%">
              <stop offset="78%" stopColor="#60A5FA" stopOpacity="0" />
              <stop offset="90%" stopColor="#60A5FA" stopOpacity="0.22" />
              <stop offset="97%" stopColor="#93C5FD" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0" />
            </radialGradient>

            {/* Top-left solar specular reflection */}
            <radialGradient id="earthSpec" cx="28%" cy="22%" r="48%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.24" />
              <stop offset="45%" stopColor="#60A5FA" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#0C1627" stopOpacity="0" />
            </radialGradient>

            {/* Lower-right terminator shadow */}
            <radialGradient id="earthShadow" cx="78%" cy="74%" r="62%">
              <stop offset="0%" stopColor="#020612" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#020612" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#020612" stopOpacity="0" />
            </radialGradient>

            {/* Subtle illuminated landmass gradient */}
            <linearGradient id="indiaGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#0E3A6E" stopOpacity="0.52" />
            </linearGradient>

            <clipPath id="earthClip">
              <circle cx="280" cy="218" r="154" />
            </clipPath>
          </defs>

          {/* Distant starfield accents */}
          {[
            [42, 46, 1.2],
            [96, 82, 0.9],
            [492, 54, 1.1],
            [522, 134, 0.8],
            [56, 336, 1.0],
            [498, 344, 1.2],
            [442, 382, 0.9],
            [132, 392, 0.8],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#CBD5E1"
              opacity={0.45}
            />
          ))}

          {/* Outer atmospheric halo */}
          <circle cx="280" cy="218" r="172" fill="url(#earthAtmo)" />

          {/* Animated Orbital Paths */}
          <ellipse
            cx="280"
            cy="218"
            rx="218"
            ry="76"
            transform="rotate(-19 280 218)"
            fill="none"
            stroke="#8BB8E8"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />
          <ellipse
            cx="280"
            cy="218"
            rx="200"
            ry="114"
            transform="rotate(24 280 218)"
            fill="none"
            stroke="#E34444"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="3 8"
            className="animate-dash-flow"
          />

          {/* 3D Ocean Sphere */}
          <circle
            cx="280"
            cy="218"
            r="154"
            fill="url(#earthOcean3D)"
            stroke="#60A5FA"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />

          {/* Clipped Continents, Illuminated India, and Lat/Lng Grid */}
          <g clipPath="url(#earthClip)">
            {/* Subtle curved latitude / longitude grid */}
            {[-100, -52, 0, 52, 100].map((dy) => {
              const rx = Math.sqrt(Math.max(10, 154 * 154 - dy * dy));
              return (
                <ellipse
                  key={dy}
                  cx="280"
                  cy={218 + dy}
                  rx={rx}
                  ry={Math.max(8, rx * 0.24)}
                  fill="none"
                  stroke="#93C5FD"
                  strokeOpacity="0.12"
                  strokeWidth="0.8"
                />
              );
            })}
            {[46, 94, 132].map((rx) => (
              <ellipse
                key={rx}
                cx="280"
                cy="218"
                rx={rx}
                ry="154"
                fill="none"
                stroke="#93C5FD"
                strokeOpacity="0.12"
                strokeWidth="0.8"
              />
            ))}

            {/* Surrounding Eurasian / Middle East / Africa coastlines */}
            <path
              d="M126 164 L162 146 L210 132 L248 142 L262 158 L244 184 L212 192 L182 224 L168 274 L148 258 L126 218 Z"
              fill="#152B4A"
              stroke="#60A5FA"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
            <path
              d="M192 92 L268 78 L342 86 L402 114 L424 152 L396 184 L360 198 L338 188 L322 158 L280 144 L236 142 L206 126 Z"
              fill="#173156"
              stroke="#60A5FA"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            {/* Southeast Asia & islands */}
            <path
              d="M332 194 L362 184 L388 212 L380 248 L360 258 L346 234 Z"
              fill="#162F52"
              stroke="#60A5FA"
              strokeOpacity="0.26"
              strokeWidth="0.85"
            />
            {/* Indian Ocean / Sri Lanka */}
            <ellipse
              cx="287"
              cy="286"
              rx="4.5"
              ry="7"
              fill="#2B5EA4"
              stroke="#93C5FD"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />

            {/* Illuminated INDIA Subcontinent (centered hero focal point) */}
            <path
              d="M262 136 L284 134 L298 146 L296 164 L318 176 L336 174 L344 188 L328 202 L316 206 L300 232 L286 266 L276 276 L266 254 L256 226 L244 202 L248 182 L256 166 L252 148 Z"
              fill="url(#indiaGlow)"
              stroke="#93C5FD"
              strokeOpacity="0.9"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />

            {/* Subtle internal illuminated India grid/corridor lines */}
            <path
              d="M274 162 L256 222 L276 264 M274 162 L320 204 L276 264 M256 222 L320 204"
              fill="none"
              stroke="#BFDBFE"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />

            {/* Specular highlight & realistic dark terminator */}
            <circle cx="280" cy="218" r="154" fill="url(#earthSpec)" />
            <circle cx="280" cy="218" r="154" fill="url(#earthShadow)" />
          </g>

          {/* Subtle glowing Earth horizon crescent on top-left limb */}
          <path
            d="M 152 138 A 154 154 0 0 1 356 84"
            fill="none"
            stroke="#BFDBFE"
            strokeOpacity="0.6"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Animated dashed great-circle connections between signals */}
          <path
            d="M 274 162 Q 248 188 256 222"
            fill="none"
            stroke="#E34444"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />
          <path
            d="M 256 222 Q 262 248 276 264"
            fill="none"
            stroke="#E34444"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            className="animate-dash-flow"
          />
          <path
            d="M 274 162 Q 302 174 320 204"
            fill="none"
            stroke="#8BB8E8"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <path
            d="M 320 204 Q 304 242 276 264"
            fill="none"
            stroke="#8BB8E8"
            strokeWidth="1.3"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />

          {/* Pulsating India Emergency Signal Markers */}
          {SIGNALS.map((sig) => {
            const isActive = sig.id === activeId;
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
                  opacity="0.28"
                  className="animate-pulse-ring"
                />
                <circle
                  r={isActive ? 6 : 4.8}
                  fill={sig.color}
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                />
              </g>
            );
          })}

          {/* Floating Intelligence Callouts */}
          <g transform="translate(352, 108)">
            <rect
              width="148"
              height="44"
              rx="8"
              fill="#0E1D34"
              fillOpacity="0.92"
              stroke="#60A5FA"
              strokeOpacity="0.38"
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
              y="33"
              fill="#8BB8E8"
              style={{ fontSize: "9px", fontFamily: "monospace" }}
            >
              India · 2 linked signals
            </text>
          </g>

          <g transform="translate(42, 134)">
            <rect
              width="146"
              height="44"
              rx="8"
              fill="#0E1D34"
              fillOpacity="0.92"
              stroke="#E34444"
              strokeOpacity="0.42"
              strokeWidth="1"
            />
            <circle cx="14" cy="15" r="3.5" fill="#E34444" />
            <text
              x="24"
              y="18"
              fill="#FFFFFF"
              style={{ fontSize: "10.5px", fontWeight: 600 }}
            >
              {active.label}
            </text>
            <text
              x="14"
              y="33"
              fill="#CBD5E1"
              style={{ fontSize: "9px", fontFamily: "monospace" }}
            >
              {active.sub}
            </text>
          </g>

          <g transform="translate(342, 274)">
            <rect
              width="156"
              height="44"
              rx="8"
              fill="#0E1D34"
              fillOpacity="0.92"
              stroke="#F59E0B"
              strokeOpacity="0.42"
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
              y="33"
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
        <span>Simulated signals · Centered on India</span>
      </div>
    </div>
  );
}
