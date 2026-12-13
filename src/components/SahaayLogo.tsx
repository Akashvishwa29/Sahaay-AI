import React from "react";

interface SahaayLogoProps {
  className?: string;
  size?: number;
  variant?: "dark" | "light";
  showWordmark?: boolean;
}

export function SahaayLogo({
  className = "",
  size = 28,
  variant = "dark",
  showWordmark = true,
}: SahaayLogoProps) {
  const isLightText = variant === "light";
  const tileFill = isLightText ? "#FFFFFF" : "#0B1220";
  const strokeMain = isLightText ? "#0B1220" : "#FFFFFF";
  const accent = "#DC2626";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural chamfered square */}
        <rect x="1" y="1" width="34" height="34" rx="8" fill={tileFill} />
        {/* Outer precision shield geometry */}
        <path
          d="M18 6.5L27.5 11.2V18.8C27.5 24.3 23.4 28.4 18 30C12.6 28.4 8.5 24.3 8.5 18.8V11.2L18 6.5Z"
          stroke={strokeMain}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Converging multimodal vectors */}
        <path
          d="M12.5 14.5L18 18.5L23.5 14.5"
          stroke={strokeMain}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 18.5V25"
          stroke={strokeMain}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Signal vermilion beacon core */}
        <circle cx="18" cy="12.5" r="2.6" fill={accent} />
      </svg>
      {showWordmark && (
        <span className="inline-flex items-baseline gap-1.5 tracking-tight">
          <span
            className={`text-[15px] font-semibold leading-none ${
              isLightText ? "text-white" : "text-[#0F172A]"
            }`}
          >
            Sahaay
          </span>
          <span
            className={`text-[10px] font-mono font-semibold uppercase tracking-[0.14em] px-1.5 py-0.5 rounded border leading-none ${
              isLightText
                ? "text-slate-300 border-slate-700 bg-slate-800/80"
                : "text-slate-600 border-slate-200 bg-slate-100"
            }`}
          >
            AI
          </span>
        </span>
      )}
    </span>
  );
}
