import React from "react";
import { Eye, MessageSquareWarning, Sparkles } from "lucide-react";

interface EvidencePanelsProps {
  userClaims: string[];
  observableEvidence: string[];
  aiInference: string[];
}

/**
 * Renders the three strictly separated epistemic panels required on every
 * Sahaay AI Intelligence Report so facts, claims, and model inferences never blur.
 */
export function EvidencePanels({
  userClaims,
  observableEvidence,
  aiInference,
}: EvidencePanelsProps) {
  return (
    <section aria-labelledby="evidence-separation-heading">
      <div className="flex items-center justify-between mb-3">
        <h2
          id="evidence-separation-heading"
          className="text-sm font-semibold text-[#142033]"
        >
          Evidence Separation
        </h2>
        <span className="font-mono text-[11px] text-slate-500">
          Epistemic provenance enforced
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 mb-3">
            <MessageSquareWarning className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>User Claims</span>
            <span className="ml-auto font-mono text-[10px] text-slate-500">
              UNVERIFIED
            </span>
          </div>
          <ul className="space-y-2.5 text-[13.5px] text-slate-700 leading-relaxed">
            {userClaims.map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] mb-3">
            <Eye className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
            <span>Observable Evidence</span>
            <span className="ml-auto font-mono text-[10px] text-[#0F766E]/80">
              GROUNDED
            </span>
          </div>
          <ul className="space-y-2.5 text-[13.5px] text-slate-800 leading-relaxed">
            {observableEvidence.map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0D9488] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1E40AF] mb-3">
            <Sparkles className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
            <span>AI Inference</span>
            <span className="ml-auto font-mono text-[10px] text-[#1E40AF]/80">
              DRAFT
            </span>
          </div>
          <ul className="space-y-2.5 text-[13.5px] text-slate-800 leading-relaxed">
            {aiInference.map((item, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
