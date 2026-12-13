"use client";

import React, { useEffect, useState } from "react";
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
    greeting: string;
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
    dismissGreeting: string;
  }
> = {
  en: {
    badge: "NAVIGATION ASSISTANT",
    greeting: "Need help? I can guide you.",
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
    dismissGreeting: "Dismiss greeting",
  },
  hi: {
    badge: "सहायता नेविगेशन",
    greeting: "मदद चाहिए? मैं मार्गदर्शन करूँ।",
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
    dismissGreeting: "संदेश हटाएँ",
  },
};

export function SahaayRobot() {
  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="no-print fixed bottom-20 md:bottom-5 right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5">
      {/* Compact Assistant Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="w-[300px] sm:w-[328px] rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/25 overflow-hidden animate-fade-up"
        >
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
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-[#C81E1E] hover:bg-[#A51616] px-3 py-2.5 text-xs font-semibold text-white transition-colors"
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

      {/* Dismissible Greeting Bubble */}
      {!open && showGreeting && (
        <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-white pl-3.5 pr-2 py-1.5 shadow-lg shadow-slate-950/15 animate-fade-up">
          <button
            type="button"
            onClick={() => {
              setOpen(true);
              setShowGreeting(false);
            }}
            className="text-xs font-medium text-[#142033] hover:text-[#1D4ED8] transition-colors cursor-pointer"
          >
            {t.greeting}
          </button>
          <button
            type="button"
            onClick={() => setShowGreeting(false)}
            aria-label={t.dismissGreeting}
            className="p-0.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Premium 3D White-and-Blue Robot Character Trigger */}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setShowGreeting(false);
        }}
        aria-label={open ? t.closeAria : t.openAria}
        aria-expanded={open}
        className="group relative flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8BB8E8] rounded-full"
      >
        {/* Glowing ambient pedestal shadow */}
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full bg-[#60A5FA]/25 blur-lg opacity-80 group-hover:opacity-100 transition-opacity"
        />
        <span
          className="relative h-[74px] w-[74px] sm:h-[86px] sm:w-[86px] rounded-full border-2 border-[#8BB8E8]/80 bg-white shadow-2xl shadow-slate-950/35 overflow-hidden animate-float-gentle transition-transform duration-200 group-hover:scale-105"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/sahaay-robot.jpg"
            alt="Sahaay AI 3D Assistant Robot"
            className="h-full w-full object-cover scale-[1.08] translate-y-0.5"
          />
          {/* Live status beacon dot */}
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 right-1.5 h-3 w-3 rounded-full bg-[#10B981] border-2 border-white shadow"
          />
        </span>
      </button>
    </div>
  );
}
