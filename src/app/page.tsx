import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  GitMerge,
  ExternalLink,
  Eye,
  MessageSquareWarning,
  Sparkles,
} from "lucide-react";
import { SahaayLogo } from "@/components/SahaayLogo";
import { HeroGlobe } from "@/components/HeroGlobe";
import { LandingPreview } from "@/components/LandingPreview";
import { SahaayRobot } from "@/components/SahaayRobot";
import { VERIFIED_RESOURCES } from "@/lib/resources";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#142033]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#E34444] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      {/* Approved Midnight-Navy Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0C1627]/95 backdrop-blur border-b border-[#1E2D47]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" aria-label="Sahaay.ai Home">
            <SahaayLogo size={28} variant="light" />
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-slate-300"
          >
            <a href="#platform" className="hover:text-white transition-colors">
              Platform
            </a>
            <a href="#intelligence" className="hover:text-white transition-colors">
              Intelligence
            </a>
            <a href="#resources" className="hover:text-white transition-colors">
              Resources
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="tel:112"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#2C4061] bg-[#132038] px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:bg-[#1B2C4A] transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#E34444]" />
              <span>112</span>
            </a>
            <Link
              href="/report"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#E34444] hover:bg-[#CC3333] px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <span>Report Incident</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* Exact Approved Full-Width Midnight-Navy Hero */}
        <section
          className="relative bg-[#0C1627] text-white overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle at 72% 48%, rgba(30,64,175,0.28) 0%, rgba(12,22,39,0.92) 48%, #0C1627 100%)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-5 animate-fade-up relative z-10">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#8BB8E8]">
                AI FOR HUMANITY
              </p>

              <h1 className="text-[46px] sm:text-[62px] lg:text-[68px] xl:text-[74px] font-bold tracking-[-0.04em] leading-[0.98]">
                <span className="block text-white">Every signal.</span>
                <span className="block text-white">Every second.</span>
                <span className="block text-[#8BB8E8]">Every life.</span>
              </h1>

              <p className="text-base sm:text-[18px] text-slate-300 leading-relaxed max-w-lg">
                From fragmented emergency information to coordinated action.
                Intelligence built for the moments that matter.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/report"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E34444] hover:bg-[#CC3333] px-7 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-red-950/30 transition-all hover:scale-[1.02]"
                >
                  <span>Report Emergency</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400/60 bg-white/5 hover:bg-white/12 px-7 py-3.5 text-[15px] font-medium text-white transition-colors"
                >
                  <span>Explore Platform</span>
                </Link>
              </div>

              <p className="pt-2 text-xs text-slate-400 tracking-wide">
                Powered by Google Gemini · Hindi &amp; English
              </p>
            </div>

            {/* Right Photorealistic 3D Earth Globe Column */}
            <div className="lg:col-span-7 animate-fade-up stagger-2">
              <HeroGlobe />
            </div>
          </div>
        </section>

        {/* Below Hero: Approved White 3-Column Section */}
        <section id="platform" className="bg-white py-20 md:py-24 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-14">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#E34444] mb-3">
                FROM CRISIS TO ACTION
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.025em] leading-[1.1] text-[#142033]">
                Clarity when it matters most.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-slate-200">
              {[
                {
                  num: "01",
                  title: "Capture",
                  body: "Report chaotic incidents using raw text, scene photos, map screenshots, or live voice memos in Hindi and English with optional location.",
                  href: "/report",
                  cta: "Open Intake",
                },
                {
                  num: "02",
                  title: "Understand",
                  body: "Gemini structures incoming reports into urgency assessments, missing facts, and three separated panels: User Claims, Observable Evidence, and AI Inference.",
                  href: "/incidents/INC-2401",
                  cta: "View Intelligence Report",
                },
                {
                  num: "03",
                  title: "Act",
                  body: "Execute a prioritized safety checklist, read an editable 30-second 112 call script, export reports, or correlate multiple witness accounts in Incident Fusion.",
                  href: "/dashboard",
                  cta: "Open Command Center",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-sm font-semibold text-[#E34444] tabular-nums">
                      {step.num}
                    </span>
                    <h3 className="mt-4 text-xl font-medium tracking-tight text-[#142033]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] text-slate-600 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                  <Link
                    href={step.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#142033] hover:text-[#E34444] transition-colors"
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Product Preview */}
        <section id="intelligence" className="bg-[#F6F7F9] py-20 md:py-24 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-slate-500 mb-2">
                LIVE PREVIEW · SIMULATED DATA
              </p>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#142033]">
                Built to prevent panic-driven miscommunication.
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-slate-600">
                Switch between simulated emergency scenarios to inspect how
                Sahaay.ai separates unverified claims from observable evidence
                and prepares a calm 112 dispatcher script.
              </p>
            </div>
            <LandingPreview />
          </div>
        </section>

        {/* Incident Fusion Showcase */}
        <section className="bg-[#0C1627] text-white py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#2C4061] bg-[#132038] px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#8BB8E8]">
                <GitMerge className="h-3.5 w-3.5" />
                Incident Fusion
              </div>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight">
                Correlate multiple witness reports without losing contradictions.
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Click any report node to inspect verbatim source evidence.
                Gemini compares overlapping claims, surfaces location or origin
                contradictions, and supports human-confirmed merging.
              </p>
              <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-200 leading-relaxed">
                <strong className="font-semibold">Safety rule:</strong>{" "}
                Correlation is never treated as independent factual verification.
              </div>
              <Link
                href="/fusion"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E34444] hover:bg-[#CC3333] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Open Incident Fusion</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#1E2D47] bg-[#111F36] p-4 sm:p-5">
                <svg
                  viewBox="0 0 560 270"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Incident Fusion SVG diagram showing two simulated witness reports connected by dashed lines into a central Proposed Unified Incident node."
                >
                  <path
                    d="M 185 74 C 240 74, 240 128, 300 128"
                    fill="none"
                    stroke="#8BB8E8"
                    strokeWidth="1.8"
                    strokeDasharray="6 6"
                    className="animate-dash-flow"
                  />
                  <path
                    d="M 185 196 C 240 196, 240 144, 300 144"
                    fill="none"
                    stroke="#E34444"
                    strokeWidth="1.8"
                    strokeDasharray="6 6"
                    className="animate-dash-flow"
                  />

                  <g transform="translate(18, 30)">
                    <rect
                      width="168"
                      height="88"
                      rx="8"
                      fill="#0C1627"
                      stroke="#2C4061"
                      strokeWidth="1.2"
                    />
                    <text x="14" y="24" fill="#8BB8E8" style={{ fontSize: "10px", fontFamily: "monospace" }}>
                      INC-2401 · 09:12
                    </text>
                    <text x="14" y="46" fill="#FFFFFF" style={{ fontSize: "12px", fontWeight: 600 }}>
                      3rd-floor smoke plume
                    </text>
                    <text x="14" y="64" fill="#94A3B8" style={{ fontSize: "10px" }}>
                      Above pharmacy, 12th Main
                    </text>
                    <text x="14" y="78" fill="#64748B" style={{ fontSize: "9.5px" }}>
                      Text + Photo + Voice
                    </text>
                  </g>

                  <g transform="translate(18, 152)">
                    <rect
                      width="168"
                      height="88"
                      rx="8"
                      fill="#0C1627"
                      stroke="#2C4061"
                      strokeWidth="1.2"
                    />
                    <text x="14" y="24" fill="#F59E0B" style={{ fontSize: "10px", fontFamily: "monospace" }}>
                      INC-2404 · 09:16
                    </text>
                    <text x="14" y="46" fill="#FFFFFF" style={{ fontSize: "12px", fontWeight: 600 }}>
                      Rear AC popping sounds
                    </text>
                    <text x="14" y="64" fill="#94A3B8" style={{ fontSize: "10px" }}>
                      East alley behind shop
                    </text>
                    <text x="14" y="78" fill="#64748B" style={{ fontSize: "9.5px" }}>
                      Secondary witness text
                    </text>
                  </g>

                  <g transform="translate(300, 52)">
                    <rect
                      width="242"
                      height="168"
                      rx="10"
                      fill="#0C1627"
                      stroke="#8BB8E8"
                      strokeOpacity="0.6"
                      strokeWidth="1.4"
                    />
                    <rect width="242" height="32" rx="10" fill="#182945" />
                    <text x="14" y="20" fill="#FFFFFF" style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 600 }}>
                      GEMINI FUSION ANALYSIS
                    </text>
                    <text x="14" y="56" fill="#8BB8E8" style={{ fontSize: "10px", fontWeight: 600 }}>
                      COMMON CLAIMS
                    </text>
                    <text x="14" y="73" fill="#CBD5E1" style={{ fontSize: "10.5px" }}>
                      • Dark smoke near 12th Main block
                    </text>
                    <text x="14" y="88" fill="#CBD5E1" style={{ fontSize: "10.5px" }}>
                      • Ground evacuation reported
                    </text>
                    <text x="14" y="114" fill="#E34444" style={{ fontSize: "10px", fontWeight: 600 }}>
                      CONTRADICTION FLAGGED
                    </text>
                    <text x="14" y="131" fill="#CBD5E1" style={{ fontSize: "10.5px" }}>
                      • 3rd-floor window vs rear AC unit
                    </text>
                    <text x="14" y="154" fill="#64748B" style={{ fontSize: "9px", fontFamily: "monospace" }}>
                      CORRELATION ≠ VERIFICATION
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Evidence Separation Strip */}
        <section className="bg-white py-16 md:py-20 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-lg border border-slate-200 bg-[#F6F7F9] p-6">
                <MessageSquareWarning className="h-5 w-5 text-slate-600 mb-3" />
                <h3 className="text-base font-medium text-[#142033]">User Claims</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Unverified statements attributed directly to the reporter,
                  preserved verbatim.
                </p>
              </div>
              <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-6">
                <Eye className="h-5 w-5 text-teal-700 mb-3" />
                <h3 className="text-base font-medium text-[#142033]">
                  Observable Evidence
                </h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Details directly grounded in submitted text, attached media,
                  timestamps, and location pins.
                </p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-6">
                <Sparkles className="h-5 w-5 text-blue-700 mb-3" />
                <h3 className="text-base font-medium text-[#142033]">
                  AI Inference
                </h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Analytical hypotheses explicitly labeled as draft model
                  inference — always deferring to humans.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Verified Emergency Resources */}
        <section id="resources" className="bg-[#F6F7F9] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#E34444] mb-2">
                  VERIFIED CONTACTS
                </p>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#142033]">
                  Official Indian emergency helplines.
                </h2>
              </div>
              <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
                Sahaay.ai does not replace official emergency dispatch. In
                life-threatening emergencies, call{" "}
                <strong className="text-[#E34444]">112</strong> immediately.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VERIFIED_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                        {res.category}
                      </span>
                      <a
                        href={`tel:${res.number}`}
                        className="font-mono text-lg font-bold text-[#E34444] hover:text-[#CC3333] tabular-nums"
                      >
                        {res.number}
                      </a>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#142033]">
                      {res.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {res.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <a
                      href={res.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-[#142033] transition-colors"
                    >
                      <span>{res.sourceLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={`tel:${res.number}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#142033] hover:text-[#E34444]"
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

      {/* Clean Midnight-Navy Footer */}
      <footer className="bg-[#0C1627] text-slate-400 border-t border-[#1E2D47] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <SahaayLogo variant="light" size={26} />
            <p className="text-xs text-slate-400 max-w-md">
              Multimodal emergency intelligence &amp; evidence separation.
              Always call 112 in immediate life-safety emergencies.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <Link href="/dashboard" className="hover:text-white transition-colors">
              Command Center
            </Link>
            <Link href="/report" className="hover:text-white transition-colors">
              Report Incident
            </Link>
            <Link href="/fusion" className="hover:text-white transition-colors">
              Incident Fusion
            </Link>
            <a
              href="tel:112"
              className="text-[#E34444] hover:text-red-300 font-semibold"
            >
              Emergency: 112
            </a>
          </div>
        </div>
      </footer>

      {/* Animated Sahaay AI Navigation Assistant Robot */}
      <SahaayRobot />
    </div>
  );
}
