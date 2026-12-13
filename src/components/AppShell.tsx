"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  GitMerge,
  PhoneCall,
  ChevronLeft,
  ChevronRight,
  ChevronRight as CrumbSep,
  Home,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { SahaayLogo } from "./SahaayLogo";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface AppShellProps {
  children: React.ReactNode;
  breadcrumbs: BreadcrumbItem[];
  title?: string;
  subtitle?: string;
  headerActions?: React.ReactNode;
}

const NAV_ITEMS = [
  {
    href: "/dashboard",
    label: "Command Center",
    shortLabel: "Center",
    icon: LayoutDashboard,
  },
  {
    href: "/report",
    label: "Report Emergency",
    shortLabel: "Report",
    icon: PlusCircle,
  },
  {
    href: "/fusion",
    label: "Incident Fusion",
    shortLabel: "Fusion",
    icon: GitMerge,
  },
];

export function AppShell({
  children,
  breadcrumbs,
  title,
  subtitle,
  headerActions,
}: AppShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [geminiLive, setGeminiLive] = useState<boolean | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const sync = () => setIsOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/status")
      .then((res) => res.json())
      .then((data: { geminiConfigured?: boolean }) => {
        if (active) setGeminiLive(Boolean(data.geminiConfigured));
      })
      .catch(() => {
        if (active) setGeminiLive(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex bg-[#F6F7F9] text-[#142033]">
      {/* WCAG 2.2 AA Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#0C1627] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      {/* Desktop Collapsible Midnight-Navy Sidebar (232px) */}
      <aside
        aria-label="Workspace sidebar"
        className={`no-print hidden md:flex flex-col shrink-0 bg-[#0C1627] text-slate-200 border-r border-[#1E2D47] transition-[width] duration-200 ease-out sticky top-0 h-screen ${
          collapsed ? "w-[72px]" : "w-[232px]"
        }`}
      >
        {/* Brand row */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#1E2D47]">
          <Link href="/" className="overflow-hidden" aria-label={collapsed ? "Sahaay AI Home" : undefined}>
            <SahaayLogo
              variant="light"
              size={28}
              showWordmark={!collapsed}
            />
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-[#111A2E] transition-colors cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Navigation links */}
        <nav
          aria-label="Primary workspace navigation"
          className="flex-1 px-3 py-4 space-y-1"
        >
          {!collapsed && (
            <p className="px-3 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
              Operations
            </p>
          )}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#162238] text-white border border-slate-700/80"
                    : "text-slate-400 hover:text-white hover:bg-[#111A2E] border border-transparent"
                } ${collapsed ? "justify-center px-0" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-200"
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}

          {!collapsed && (
            <div className="pt-6 px-3">
              <p className="pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                Engine Status
              </p>
              <div className="rounded-lg border border-[#1E293B] bg-[#111A2E] p-3 text-xs">
                <div className="flex items-center gap-2 font-medium text-slate-200">
                  {geminiLive ? (
                    <>
                      <ShieldCheck className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                      <span>Gemini 3.5 Flash-Lite</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span>Simulated Fallback</span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                  {geminiLive
                    ? "Live multimodal API active for intake and Incident Fusion."
                    : "No GEMINI_API_KEY detected. Outputs are clearly labeled offline triage drafts."}
                </p>
              </div>
            </div>
          )}
        </nav>

        {/* Always-accessible Call 112 footer */}
        <div className="p-3 border-t border-[#1E2D47]">
          <a
            href="tel:112"
            className={`flex items-center justify-center gap-2 rounded-lg bg-[#C81E1E] hover:bg-[#A51616] text-white font-semibold text-xs transition-colors ${
              collapsed ? "h-10 w-10 mx-auto" : "py-2.5 px-3"
            }`}
            aria-label={collapsed ? "Call 112 Emergency" : undefined}
          >
            <PhoneCall className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Call 112 Emergency</span>}
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        {/* Top Workspace Header */}
        <header className="no-print sticky top-0 z-30 h-14 bg-white/95 backdrop-blur border-b border-slate-200 px-4 md:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="md:hidden shrink-0" aria-label="Home">
              <SahaayLogo size={26} showWordmark={false} />
            </Link>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0 overflow-hidden"
            >
              <Link
                href="/"
                aria-label="Home"
                className="hidden sm:inline-flex items-center hover:text-slate-900 transition-colors"
              >
                <Home className="h-3.5 w-3.5" />
              </Link>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={crumb.label + idx}>
                  <CrumbSep className="h-3.5 w-3.5 text-slate-300 shrink-0 hidden sm:inline" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-slate-900 transition-colors truncate"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-medium text-slate-900 truncate">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {headerActions}
            <a
              href="tel:112"
              className="md:hidden inline-flex items-center gap-1.5 rounded-md bg-[#DC2626] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C] transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>112</span>
            </a>
            <Link
              href="/report"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#C81E1E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A51616] transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>New Incident</span>
            </Link>
          </div>
        </header>

        <main id="main-content" className="flex-1">
          {!isOnline && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border-b border-[#FECACA] px-4 md:px-6 py-2.5 text-xs font-medium text-[#991B1B] flex flex-wrap items-center justify-between gap-2"
            >
              <span>
                <strong>Offline / low connectivity detected:</strong> Saved reports remain viewable locally. Live AI analysis requires a connection.
              </span>
              <a
                href="tel:112"
                className="font-semibold underline underline-offset-2 text-[#E34444]"
              >
                Call 112 directly
              </a>
            </div>
          )}
          {/* Page Title Strip */}
          {(title || subtitle) && (
            <div className="bg-white border-b border-slate-200 px-4 md:px-6 py-4">
              {title && (
                <h1 className="text-xl md:text-[22px] font-semibold tracking-tight text-slate-900">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="mt-1 text-sm text-slate-600 max-w-3xl">
                  {subtitle}
                </p>
              )}
            </div>
          )}

          {/* Workspace Main */}
          <div className="px-4 md:px-6 py-6 max-w-[1440px] w-full mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 grid grid-cols-4 h-16 px-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                isActive ? "text-[#0B1220]" : "text-slate-500"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isActive ? "text-[#0B1220]" : "text-slate-400"
                }`}
              />
              <span>{item.shortLabel}</span>
            </Link>
          );
        })}
        <a
          href="tel:112"
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold text-[#DC2626]"
        >
          <PhoneCall className="h-5 w-5" />
          <span>Call 112</span>
        </a>
      </nav>
    </div>
  );
}
