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

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Crisp rounded square container */}
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill={isLightText ? "#162338" : "#0C1627"}
          stroke={isLightText ? "#2A3E5E" : "#0C1627"}
          strokeWidth="1.2"
        />
        {/* Approved emergency red cross mark */}
        <rect x="13.25" y="7.5" width="5.5" height="17" rx="1.4" fill="#E34444" />
        <rect x="7.5" y="13.25" width="17" height="5.5" rx="1.4" fill="#E34444" />
      </svg>
      {showWordmark && (
        <span className="inline-flex items-baseline tracking-[-0.02em] leading-none">
          <span
            className={`text-[16px] font-semibold ${
              isLightText ? "text-white" : "text-[#142033]"
            }`}
          >
            Sahaay
          </span>
          <span
            className={`text-[16px] font-medium ${
              isLightText ? "text-[#8BB8E8]" : "text-[#E34444]"
            }`}
          >
            .ai
          </span>
        </span>
      )}
    </span>
  );
}
