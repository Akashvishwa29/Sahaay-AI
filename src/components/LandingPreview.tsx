"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  HeartPulse,
  CarFront,
  Eye,
  MessageSquareWarning,
  Sparkles,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { UrgencyBadge } from "./UrgencyBadge";
import type { UrgencyLevel } from "@/lib/types";

interface DemoScenario {
  id: string;
  label: string;
  icon: React.ReactNode;
  urgency: UrgencyLevel;
  rawInput: string;
  claims: string[];
  observable: string[];
  inference: string[];
  script: string;
  incidentId: string;
}

const SCENARIOS: DemoScenario[] = [
  {
    id: "fire",
    label: "Building Smoke",
    icon: <Flame className="h-4 w-4" />,
    urgency: "CRITICAL",
    rawInput:
      "Dark smoke coming out of the third floor window above the pharmacy on 12th Main. Someone said two workers might still be inside the back storage room.",
    claims: [
      "Two workers may still be inside the rear storage room (unconfirmed).",
      "No fire engines have arrived on scene yet.",
    ],
    observable: [
      "Heavy dark smoke plume from 3rd-floor window above pharmacy.",
      "Audio notes burning plastic odor; no open flames visible.",
    ],
    inference: [
      "Synthetic/electrical combustion possible; elevated life-safety risk until floor is swept.",
    ],
    script:
      "Emergency at Indiranagar 12th Main above the pharmacy. Heavy dark smoke from the 3rd floor, possible 2 trapped workers. Request Fire 101 + Ambulance 108.",
    incidentId: "INC-2401",
  },
  {
    id: "medical",
    label: "Cardiac Distress",
    icon: <HeartPulse className="h-4 w-4" />,
    urgency: "CRITICAL",
    rawInput:
      "My father (68) suddenly started sweating and holding his chest about 10 minutes ago. Pain in his left shoulder. Gate code is 4092.",
    claims: [
      "Symptom onset reported ~10 minutes ago.",
      "Patient took morning blood pressure medication.",
    ],
    observable: [
      "Patient conscious, seated upright near front door, breathing rapidly.",
      "Building access gate code 4092 provided.",
    ],
    inference: [
      "Symptom triad warrants immediate cardiac-capable ambulance triage.",
    ],
    script:
      "Medical emergency, Koramangala 6th Block Lane 3. 68yo male, chest pressure radiating to left shoulder, heavy sweating for 10 min. Gate code 4092.",
    incidentId: "INC-2403",
  },
  {
    id: "road",
    label: "Road Collision",
    icon: <CarFront className="h-4 w-4" />,
    urgency: "HIGH",
    rawInput:
      "Car hit a scooter right under the Domlur signal. Rider is awake with helmet on but cannot stand on his left leg. Cars are squeezing past.",
    claims: [
      "Rider reportedly cannot bear weight on left leg.",
      "Helmet stayed fastened during impact.",
    ],
    observable: [
      "Collision located in westbound lane under Domlur Flyover.",
      "Active traffic congestion creates secondary collision hazard.",
    ],
    inference: [
      "Possible lower-limb fracture; do not move rider unless immediate fire/traffic danger.",
    ],
    script:
      "Road accident under Domlur Flyover, westbound. Scooter vs car. Rider conscious, helmet on, possible leg injury. Need 108 Ambulance & 100 Traffic Police.",
    incidentId: "INC-2402",
  },
];

export function LandingPreview() {
  const [selected, setSelected] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === selected) ?? SCENARIOS[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#0B1220] text-white">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
            Simulated Demo Data
          </span>
          <span className="text-xs text-slate-300 hidden sm:inline">
            Interactive evidence-separation preview
          </span>
        </div>

        {/* Scenario switcher */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Demo scenarios">
          {SCENARIOS.map((s) => {
            const active = s.id === selected;
            return (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-label={s.label}
                aria-selected={active}
                onClick={() => setSelected(s.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-white text-[#0B1220]"
                    : "text-slate-300 hover:text-white hover:bg-slate-800"
                }`}
              >
                {s.icon}
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive body */}
      <div className="p-5 md:p-6 space-y-5">
        {/* Input strip */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                Raw Bystander Input ({current.incidentId})
              </span>
              <UrgencyBadge urgency={current.urgency} />
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              &ldquo;{current.rawInput}&rdquo;
            </p>
          </div>
          <Link
            href={`/incidents/${current.incidentId}`}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <span>Open Full Report</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Three separated evidence panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-3">
              <MessageSquareWarning className="h-4 w-4 text-slate-500" />
              <span>User Claims</span>
            </div>
            <ul className="space-y-2 text-[13px] text-slate-600 leading-relaxed">
              {current.claims.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] mb-3">
              <Eye className="h-4 w-4 text-[#0D9488]" />
              <span>Observable Evidence</span>
            </div>
            <ul className="space-y-2 text-[13px] text-slate-700 leading-relaxed">
              {current.observable.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0D9488] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E40AF] mb-3">
              <Sparkles className="h-4 w-4 text-[#1D4ED8]" />
              <span>AI Inference (Draft)</span>
            </div>
            <ul className="space-y-2 text-[13px] text-slate-700 leading-relaxed">
              {current.inference.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dispatcher script bar */}
        <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B91C1C] mb-1">
              Ready-to-read 112 Dispatcher Script
            </p>
            <p className="text-[13px] text-slate-800 leading-relaxed">
              {current.script}
            </p>
          </div>
          <a
            href="tel:112"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call 112</span>
          </a>
        </div>
      </div>
    </div>
  );
}
