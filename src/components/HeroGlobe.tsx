"use client";

import React, { useState } from "react";
import {
  Layers,
  AlertTriangle,
  GitMerge,
  ShieldCheck,
} from "lucide-react";

interface SignalDot {
  id: string;
  city: string;
  top: string;
  left: string;
  color: string;
}

const INDIA_SIGNALS: SignalDot[] = [
  { id: "del", city: "Delhi", top: "46%", left: "48%", color: "#60A5FA" },
  { id: "mum", city: "Mumbai", top: "57%", left: "44%", color: "#E34444" },
  { id: "blr", city: "Bengaluru", top: "64%", left: "48%", color: "#E34444" },
  { id: "kol", city: "Kolkata", top: "54%", left: "57%", color: "#60A5FA" },
];

export function HeroGlobe() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[680px] mx-auto select-none lg:scale-[1.08] lg:translate-x-4"
    >
      {/* Cinematic atmospheric glow behind Earth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 46% 44%, rgba(59,130,246,0.30) 0%, rgba(30,64,175,0.12) 42%, rgba(12,22,39,0) 72%)",
        }}
      />

      {/* Parallax wrapper */}
      <div
        className="relative aspect-square w-full"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: "transform 220ms ease-out",
        }}
      >
        {/* Photorealistic 3D Earth Asset centered on India */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/earth-india.jpg"
          alt="Photorealistic 3D Earth centered on India with glowing city lights and atmospheric horizon"
          className="w-full h-full object-contain mix-blend-screen pointer-events-none"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, black 56%, rgba(0,0,0,0.6) 68%, transparent 78%)",
            maskImage:
              "radial-gradient(circle at 50% 50%, black 56%, rgba(0,0,0,0.6) 68%, transparent 78%)",
          }}
        />

        {/* Animated Orbital Paths & Signal Arcs Overlay */}
        <svg
          viewBox="0 0 600 600"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Bright blue outer orbital rings */}
          <ellipse
            cx="300"
            cy="300"
            rx="276"
            ry="102"
            transform="rotate(-22 300 300)"
            fill="none"
            stroke="#60A5FA"
            strokeOpacity="0.48"
            strokeWidth="1.4"
            strokeDasharray="6 7"
            className="animate-dash-flow"
          />
          <ellipse
            cx="300"
            cy="300"
            rx="258"
            ry="142"
            transform="rotate(26 300 300)"
            fill="none"
            stroke="#93C5FD"
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="5 9"
            className="animate-dash-flow"
          />
          {/* Subtle glowing Earth horizon arc */}
          <path
            d="M 104 260 A 212 212 0 0 1 398 112"
            fill="none"
            stroke="#BFDBFE"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Dashed connections between Indian emergency signal coordinates */}
          <path
            d="M 288 276 Q 254 310 264 342"
            fill="none"
            stroke="#E34444"
            strokeWidth="2"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <path
            d="M 264 342 Q 272 368 288 384"
            fill="none"
            stroke="#E34444"
            strokeWidth="2"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <path
            d="M 288 276 Q 318 292 342 324"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <path
            d="M 342 324 Q 322 362 288 384"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeDasharray="4 6"
            className="animate-dash-flow"
          />
        </svg>

        {/* Pulsating Emergency Signal Pins */}
        {INDIA_SIGNALS.map((sig) => (
          <div
            key={sig.id}
            style={{ top: sig.top, left: sig.left }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            <span
              className="absolute -inset-2.5 rounded-full animate-pulse-ring"
              style={{ backgroundColor: sig.color, opacity: 0.45 }}
            />
            <span
              className="relative block h-3 w-3 rounded-full border-2 border-white shadow-lg"
              style={{ backgroundColor: sig.color }}
            />
          </div>
        ))}

        {/* 4 Approved Floating Intelligence Labels */}
        <div className="hidden sm:flex items-center gap-2.5 rounded-lg border border-[#60A5FA]/45 bg-[#0C192E]/88 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-black/40 absolute top-[14%] left-[-2%]">
          <span className="h-7 w-7 rounded-md bg-[#1D4ED8]/25 border border-[#60A5FA]/40 flex items-center justify-center text-[#93C5FD]">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white leading-tight">
              Multimodal Inputs
            </p>
            <p className="text-[10px] font-mono text-[#93C5FD]">
              Text · Photo · Voice
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 rounded-lg border border-[#E34444]/50 bg-[#0C192E]/88 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-black/40 absolute top-[12%] right-[-1%]">
          <span className="h-7 w-7 rounded-md bg-[#E34444]/20 border border-[#E34444]/45 flex items-center justify-center text-[#FCA5A5]">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white leading-tight">
              Urgency Detected
            </p>
            <p className="text-[10px] font-mono text-[#FCA5A5]">
              Critical · Simulated
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 rounded-lg border border-[#8BB8E8]/45 bg-[#0C192E]/88 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-black/40 absolute bottom-[18%] left-[-1%]">
          <span className="h-7 w-7 rounded-md bg-[#0EA5E9]/20 border border-[#8BB8E8]/40 flex items-center justify-center text-[#8BB8E8]">
            <GitMerge className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white leading-tight">
              Incident Fusion
            </p>
            <p className="text-[10px] font-mono text-[#8BB8E8]">
              Claims ≠ Verified
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 rounded-lg border border-[#34D399]/40 bg-[#0C192E]/88 backdrop-blur-md px-3.5 py-2.5 shadow-xl shadow-black/40 absolute bottom-[14%] right-[-1%]">
          <span className="h-7 w-7 rounded-md bg-[#10B981]/20 border border-[#34D399]/40 flex items-center justify-center text-[#6EE7B7]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white leading-tight">
              Action &amp; Resources
            </p>
            <p className="text-[10px] font-mono text-[#6EE7B7]">
              112 Verified · India
            </p>
          </div>
        </div>
      </div>

      {/* Mobile compact pill row for the 4 intelligence labels */}
      <div className="sm:hidden grid grid-cols-2 gap-2 mt-2">
        {[
          { label: "Multimodal Inputs", color: "border-[#60A5FA]/40 text-[#93C5FD]" },
          { label: "Urgency Detected", color: "border-[#E34444]/40 text-[#FCA5A5]" },
          { label: "Incident Fusion", color: "border-[#8BB8E8]/40 text-[#8BB8E8]" },
          { label: "Action & Resources", color: "border-[#34D399]/40 text-[#6EE7B7]" },
        ].map((item) => (
          <span
            key={item.label}
            className={`rounded-md border bg-[#0C192E]/90 px-2.5 py-1.5 text-[10.5px] font-medium text-center ${item.color}`}
          >
            {item.label}
          </span>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.14em] text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E34444] animate-pulse" />
        <span>Simulated emergency signals · Centered on India</span>
      </div>
    </div>
  );
}
