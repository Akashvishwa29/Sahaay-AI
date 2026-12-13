import React from "react";
import {
  FileText,
  Image as ImageIcon,
  Mic,
  MonitorSmartphone,
} from "lucide-react";
import type { IncidentModality, UrgencyLevel } from "@/lib/types";

export function UrgencyBadge({
  urgency,
  size = "sm",
}: {
  urgency: UrgencyLevel;
  size?: "sm" | "md";
}) {
  const styles: Record<UrgencyLevel, string> = {
    CRITICAL:
      "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
    HIGH:
      "bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]",
    MODERATE:
      "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]",
    LOW:
      "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]",
  };

  const dotColors: Record<UrgencyLevel, string> = {
    CRITICAL: "bg-[#DC2626]",
    HIGH: "bg-[#EA580C]",
    MODERATE: "bg-[#D97706]",
    LOW: "bg-[#0D9488]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border font-mono font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } ${styles[urgency]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${dotColors[urgency]} ${
          urgency === "CRITICAL" ? "animate-pulse" : ""
        }`}
      />
      {urgency}
    </span>
  );
}

export function ModalityChip({ modality }: { modality: IncidentModality }) {
  const config: Record<
    IncidentModality,
    { label: string; icon: React.ReactNode }
  > = {
    text: { label: "Text", icon: <FileText className="h-3 w-3" /> },
    image: { label: "Photo", icon: <ImageIcon className="h-3 w-3" /> },
    screenshot: {
      label: "Screen",
      icon: <MonitorSmartphone className="h-3 w-3" />,
    },
    audio: { label: "Voice", icon: <Mic className="h-3 w-3" /> },
  };
  const item = config[modality];
  return (
    <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
      {item.icon}
      {item.label}
    </span>
  );
}
