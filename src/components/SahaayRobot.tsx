"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  PhoneCall,
  AlertCircle,
  LayoutDashboard,
  ShieldCheck,
  GitMerge,
  Globe,
} from "lucide-react";

type Lang = "en" | "hi";

const COPY: Record<
  Lang,
  {
    badge: string;
    title: string;
    subtitle: string;
    report: string;
    resources: string;
    platform: string;
    fusion: string;
    call112: string;
    disclaimer: string;
    openAria: string;
    closeAria: string;
  }
> = {
  en: {
    badge: "NAVIGATION ASSISTANT",
    title: "How can Sahaay help?",
    subtitle: "Quick shortcuts to reporting, verified helplines, and tools.",
    report: "Report Emergency",
    resources: "Find Emergency Resources",
    platform: "Explore Platform",
    fusion: "Incident Fusion",
    call112: "Call 112 Now",
    disclaimer:
      "Sahaay.ai does not automatically contact emergency services. In immediate danger, dial 112 directly.",
    openAria: "Open Sahaay assistant panel",
    closeAria: "Close Sahaay assistant panel",
  },
  hi: {
    badge: "सहायता नेविगेशन",
    title: "सहाय आपकी क्या मदद करे?",
    subtitle: "रिपोर्टिंग, सत्यापित हेल्पलाइन और टूल्स के त्वरित शॉर्टकट।",
    report: "आपातकाल रिपोर्ट करें",
    resources: "आपातकालीन संसाधन खोजें",
    platform: "प्लेटफ़ॉर्म देखें",
    fusion: "इंसिडेंट फ़्यूज़न",
    call112: "अभी 112 पर कॉल करें",
    disclaimer:
      "Sahaay.ai स्वतः आपातकालीन सेवाओं को कॉल नहीं करता। तुरंत खतरे में सीधे 112 डायल करें।",
    openAria: "सहाय असिस्टेंट खोलें",
    closeAria: "सहाय असिस्टेंट बंद करें",
  },
};

export function SahaayRobot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];

  return (
    <div className="no-print fixed bottom-20 md:bottom-5 right-4 z-40 flex flex-col items-end gap-3">
      {/* Compact Assistant Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="w-[300px] sm:w-[320px] rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 overflow-hidden animate-fade-up"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#0C1627] text-white flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#8BB8E8]">
                {t.badge}
              </p>
              <p className="text-sm font-semibold truncate">{t.title}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
                aria-label="Toggle Hindi and English"
                className="inline-flex items-center gap-1 rounded border border-[#2C4061] bg-[#132038] px-2 py-1 text-[10.5px] font-mono text-slate-200 hover:text-white cursor-pointer"
              >
                <Globe className="h-3 w-3 text-[#8BB8E8]" />
                {lang === "en" ? "हिन्दी" : "EN"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.closeAria}
                className="p-1 rounded text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-3.5 space-y-2.5">
            <p className="text-xs text-slate-600 leading-relaxed">{t.subtitle}</p>

            <div className="space-y-1.5">
              <Link
                href="/report"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] px-3 py-2 text-xs font-semibold text-[#B91C1C] transition-colors"
              >
                <AlertCircle className="h-4 w-4 text-[#E34444] shrink-0" />
                <span>{t.report}</span>
              </Link>
              <a
                href="#resources"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-medium text-[#142033] transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0" />
                <span>{t.resources}</span>
              </a>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-medium text-[#142033] transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-[#1D4ED8] shrink-0" />
                <span>{t.platform}</span>
              </Link>
              <Link
                href="/fusion"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3 py-2 text-xs font-medium text-[#142033] transition-colors"
              >
                <GitMerge className="h-4 w-4 text-slate-600 shrink-0" />
                <span>{t.fusion}</span>
              </Link>
            </div>

            <a
              href="tel:112"
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-[#E34444] hover:bg-[#CC3333] px-3 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              <span>{t.call112}</span>
            </a>

            <p className="pt-1 text-[10.5px] leading-snug text-slate-500">
              {t.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Friendly White-and-Blue Animated Robot Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.closeAria : t.openAria}
        aria-expanded={open}
        className="group relative flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#8BB8E8] cursor-pointer"
      >
        {/* Subtle ground shadow */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 h-2.5 w-10 rounded-full bg-slate-950/25 blur-sm"
        />

        <svg
          width="66"
          height="74"
          viewBox="0 0 72 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-float-gentle drop-shadow-lg transition-transform duration-200 group-hover:scale-105"
          aria-hidden="true"
        >
          {/* Antenna */}
          <line
            x1="36"
            y1="14"
            x2="36"
            y2="6"
            stroke="#8BB8E8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="36" cy="5" r="3.5" fill="#E34444" />

          {/* Waving Right Arm */}
          <g className="animate-wave-arm">
            <rect
              x="54"
              y="38"
              width="9"
              height="18"
              rx="4.5"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
              transform="rotate(-24 58 46)"
            />
            <circle cx="62" cy="37" r="3.5" fill="#8BB8E8" />
          </g>

          {/* Left Arm */}
          <rect
            x="9"
            y="43"
            width="8.5"
            height="16"
            rx="4.25"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.2"
            transform="rotate(14 13 51)"
          />

          {/* Rounded Body */}
          <rect
            x="19"
            y="42"
            width="34"
            height="28"
            rx="13"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />
          {/* Blue chest core emblem */}
          <rect x="29" y="51" width="14" height="10" rx="5" fill="#0C1627" />
          <circle cx="36" cy="56" r="2.6" fill="#8BB8E8" />

          {/* Head */}
          <rect
            x="15"
            y="14"
            width="42"
            height="29"
            rx="12"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />
          {/* Blue ear caps */}
          <rect x="11.5" y="24" width="4" height="9" rx="2" fill="#8BB8E8" />
          <rect x="56.5" y="24" width="4" height="9" rx="2" fill="#8BB8E8" />

          {/* Visor screen */}
          <rect x="21" y="20" width="30" height="17" rx="7" fill="#0C1627" />

          {/* Blinking glowing blue eyes */}
          <g className="animate-eye-blink">
            <rect x="27" y="25.5" width="5.5" height="6" rx="2.75" fill="#8BB8E8" />
            <rect x="39.5" y="25.5" width="5.5" height="6" rx="2.75" fill="#8BB8E8" />
          </g>
        </svg>
      </button>
    </div>
  );
}
