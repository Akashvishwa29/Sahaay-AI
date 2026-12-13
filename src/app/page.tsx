import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  UploadCloud,
  Layers,
  CheckSquare,
  GitMerge,
  ShieldCheck,
  ExternalLink,
  AlertCircle,
  Eye,
  MessageSquareWarning,
  Sparkles,
} from "lucide-react";
import { SahaayLogo } from "@/components/SahaayLogo";
import { HeroIntelDiagram } from "@/components/HeroIntelDiagram";
import { LandingPreview } from "@/components/LandingPreview";
import { VERIFIED_RESOURCES } from "@/lib/resources";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#0F172A]">
      {/* Sticky Minimal Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" aria-label="Sahaay AI Home">
            <SahaayLogo size={28} />
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-slate-600"
          >
            <a href="#preview" className="hover:text-slate-900 transition-colors">
              Live Preview
            </a>
            <a href="#workflow" className="hover:text-slate-900 transition-colors">
              Workflow
            </a>
            <a href="#fusion" className="hover:text-slate-900 transition-colors">
              Incident Fusion
            </a>
            <a href="#safety" className="hover:text-slate-900 transition-colors">
              Verified Resources
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Call 112</span>
            </a>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0B1220] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] transition-colors"
            >
              <span>Command Center</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Editorial Asymmetric 45/55 Hero */}
        <section className="relative bg-white border-b border-slate-200 bg-precision-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-[0.12em] text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                Emergency Intelligence Platform
              </div>

              <h1 className="text-[40px] sm:text-5xl lg:text-[62px] xl:text-[68px] font-semibold tracking-[-0.038em] leading-[1.02] text-[#0B1220]">
                From chaos to clarity.
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-lg">
                Sahaay AI transforms fragmented text, scene photos, screenshots,
                and voice notes into structured, evidence-separated intelligence
                and dispatcher-ready 112 scripts.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/report"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <AlertCircle className="h-4 w-4" />
                  <span>Report Emergency</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition-colors"
                >
                  <span>Explore Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                  No fabricated verification
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#1D4ED8]" />
                  Claims vs Evidence vs Inference
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 animate-fade-up stagger-2">
              <HeroIntelDiagram />
            </div>
          </div>
        </section>

        {/* Interactive Product Preview */}
        <section id="preview" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-2xl mb-8">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
              Product Preview
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Built to prevent panic-driven miscommunication.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Switch between simulated emergency scenarios to see how Sahaay AI
              separates unverified claims from observable evidence and drafts a
              calm dispatcher script.
            </p>
          </div>
          <LandingPreview />
        </section>

        {/* Report / Understand / Act 3-Step Workflow */}
        <section
          id="workflow"
          className="bg-white border-y border-slate-200 py-16 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
                  Operational Workflow
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  Report. Understand. Act.
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Designed for high-stress mobile and desktop operation with clear
                visual contrast and zero unnecessary friction.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: "01",
                  title: "Report",
                  icon: <UploadCloud className="h-5 w-5 text-[#DC2626]" />,
                  description:
                    "Submit raw text, photos, screenshots, or record a live voice memo in English or regional languages with optional location.",
                  link: "/report",
                  cta: "Open Intake",
                },
                {
                  step: "02",
                  title: "Understand",
                  icon: <Layers className="h-5 w-5 text-[#1D4ED8]" />,
                  description:
                    "Gemini structures the chaos into urgency level, missing facts, and three strictly separated panels: Claims, Evidence, and Inference.",
                  link: "/incidents/INC-2401",
                  cta: "View Sample Report",
                },
                {
                  step: "03",
                  title: "Act",
                  icon: <CheckSquare className="h-5 w-5 text-[#0D9488]" />,
                  description:
                    "Follow a prioritized interactive checklist, read an editable 30-second 112 dispatcher script, and export or fuse correlated reports.",
                  link: "/dashboard",
                  cta: "Open Command Center",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="h-10 w-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center">
                        {item.icon}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href={item.link}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1220] hover:text-[#1D4ED8] transition-colors"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Incident Fusion Showcase */}
        <section
          id="fusion"
          className="bg-[#0B1220] text-white py-16 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#111A2E] px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-teal-300">
                <GitMerge className="h-3.5 w-3.5" />
                Signature Capability
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                Incident Fusion correlates multiple witness reports — without losing contradictions.
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                During real emergencies, bystanders send conflicting floor numbers,
                causes, and arrival times. Sahaay AI compares multiple reports
                semantically, preserves every source record, and highlights
                contradictions for responders.
              </p>
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200 leading-relaxed">
                <strong className="font-semibold">Safety rule:</strong>{" "}
                Correlation is never treated as independent verification.
              </div>
              <Link
                href="/fusion"
                className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0B1220] hover:bg-slate-100 px-4 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>Open Incident Fusion</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 sm:p-5">
                <svg
                  viewBox="0 0 560 280"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Incident Fusion connected node graph showing two bystander reports linking into a Proposed Unified Incident with common claims and contradiction callout."
                >
                  {/* Connections */}
                  <path
                    d="M 185 78 C 240 78, 240 130, 300 130"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    className="animate-dash-flow"
                  />
                  <path
                    d="M 185 202 C 240 202, 240 150, 300 150"
                    fill="none"
                    stroke="#D97706"
                    strokeWidth="2"
                    strokeDasharray="6 8"
                    className="animate-dash-flow"
                  />

                  {/* Report A */}
                  <g transform="translate(18, 34)">
                    <rect
                      width="168"
                      height="88"
                      rx="8"
                      fill="#0B1220"
                      stroke="#334155"
                      strokeWidth="1.2"
                    />
                    <text x="14" y="24" className="fill-teal-300" style={{ fontSize: "10px", fontFamily: "monospace" }}>
                      INC-2401 • 09:12
                    </text>
                    <text x="14" y="46" className="fill-white" style={{ fontSize: "12px", fontWeight: 600 }}>
                      3rd-floor smoke plume
                    </text>
                    <text x="14" y="64" className="fill-slate-400" style={{ fontSize: "10px" }}>
                      Above pharmacy, 12th Main
                    </text>
                    <text x="14" y="78" className="fill-slate-500" style={{ fontSize: "9.5px" }}>
                      Text + Photo + Voice
                    </text>
                  </g>

                  {/* Report B */}
                  <g transform="translate(18, 158)">
                    <rect
                      width="168"
                      height="88"
                      rx="8"
                      fill="#0B1220"
                      stroke="#334155"
                      strokeWidth="1.2"
                    />
                    <text x="14" y="24" className="fill-amber-300" style={{ fontSize: "10px", fontFamily: "monospace" }}>
                      INC-2404 • 09:16
                    </text>
                    <text x="14" y="46" className="fill-white" style={{ fontSize: "12px", fontWeight: 600 }}>
                      Rear AC popping sounds
                    </text>
                    <text x="14" y="64" className="fill-slate-400" style={{ fontSize: "10px" }}>
                      East alley behind shop
                    </text>
                    <text x="14" y="78" className="fill-slate-500" style={{ fontSize: "9.5px" }}>
                      Secondary witness text
                    </text>
                  </g>

                  {/* Unified Node */}
                  <g transform="translate(300, 56)">
                    <rect
                      width="242"
                      height="168"
                      rx="10"
                      fill="#0B1220"
                      stroke="#475569"
                      strokeWidth="1.5"
                    />
                    <rect x="0" y="0" width="242" height="32" rx="10" fill="#1E293B" />
                    <text x="14" y="20" className="fill-white" style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 600 }}>
                      PROPOSED UNIFIED INCIDENT
                    </text>

                    <text x="14" y="56" className="fill-teal-300" style={{ fontSize: "10px", fontWeight: 600 }}>
                      COMMON CLAIMS
                    </text>
                    <text x="14" y="73" className="fill-slate-300" style={{ fontSize: "10.5px" }}>
                      • Dark smoke near 12th Main block
                    </text>
                    <text x="14" y="88" className="fill-slate-300" style={{ fontSize: "10.5px" }}>
                      • Ground evacuation reported
                    </text>

                    <text x="14" y="114" className="fill-amber-300" style={{ fontSize: "10px", fontWeight: 600 }}>
                      CONTRADICTION FLAGGED
                    </text>
                    <text x="14" y="131" className="fill-slate-300" style={{ fontSize: "10.5px" }}>
                      • Origin: 3rd-floor window vs rear AC
                    </text>

                    <text x="14" y="155" className="fill-slate-500" style={{ fontSize: "9px", fontFamily: "monospace" }}>
                      SOURCE EVIDENCE REMAINS INTACT
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Evidence Separation Principles */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
              Epistemic Discipline
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              AI must never blur facts with guesses.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <MessageSquareWarning className="h-5 w-5 text-slate-600 mb-3" />
              <h3 className="text-base font-semibold text-slate-900">User Claims</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Unverified statements attributed directly to the caller or
                bystander, preserved verbatim so responders know what came from
                hearsay.
              </p>
            </div>
            <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
              <Eye className="h-5 w-5 text-[#0D9488] mb-3" />
              <h3 className="text-base font-semibold text-[#0F766E]">
                Observable Evidence
              </h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                Only details directly grounded in submitted text, attached
                images, timestamps, or location pins.
              </p>
            </div>
            <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-6">
              <Sparkles className="h-5 w-5 text-[#1D4ED8] mb-3" />
              <h3 className="text-base font-semibold text-[#1E40AF]">
                AI Inference
              </h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                Analytical hypotheses and risk patterns explicitly labeled as
                draft model inference — always deferring to human responders.
              </p>
            </div>
          </div>
        </section>

        {/* Verified Emergency Resources */}
        <section
          id="safety"
          className="bg-white border-t border-slate-200 py-16 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 mb-2">
                  Responsible AI &amp; Verified Helplines
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  Official Indian emergency contacts.
                </h2>
              </div>
              <p className="text-xs text-slate-500 max-w-sm">
                Sahaay AI is a triage &amp; structuring aid, not a replacement
                for official emergency dispatch services. In life-threatening
                situations, call 112 immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VERIFIED_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                        {res.category}
                      </span>
                      <a
                        href={`tel:${res.number}`}
                        className="font-mono text-lg font-bold text-[#DC2626] hover:text-[#B91C1C] tabular-nums"
                      >
                        {res.number}
                      </a>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-slate-900">
                      {res.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {res.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-200/80 text-xs">
                    <a
                      href={res.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      <span>{res.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={`tel:${res.number}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1220] hover:text-[#DC2626]"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>Dial</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Architectural Footer */}
      <footer className="bg-[#0B1220] text-slate-400 border-t border-[#1E293B] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <SahaayLogo variant="light" size={26} />
            <p className="text-xs text-slate-400 max-w-md">
              Multimodal emergency intelligence &amp; evidence separation. Built
              for calm, accountable triage when seconds matter.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Command Center
            </Link>
            <Link href="/report" className="hover:text-white transition-colors">
              Report Emergency
            </Link>
            <Link href="/fusion" className="hover:text-white transition-colors">
              Incident Fusion
            </Link>
            <a
              href="tel:112"
              className="text-red-400 hover:text-red-300 font-semibold"
            >
              Emergency: 112
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
