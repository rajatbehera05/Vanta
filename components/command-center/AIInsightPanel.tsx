"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, CheckCircle2, Shield } from "lucide-react";

export function AIInsightPanel() {
  const [investigating, setInvestigating] = useState(false);

  const handleInvestigate = () => {
    setInvestigating(true);
    setTimeout(() => {
      setInvestigating(false);
      alert("Investigating Frankfurt authentication events... Opening analysis stream.");
    }, 600);
  };

  return (
    <div className="relative bg-gradient-to-r from-[#071016] via-[#091620] to-[#071016] border border-[#18F06E]/25 hover:border-[#18F06E]/40 rounded-xl p-5 sm:p-6 shadow-xl shadow-[#18F06E]/5 transition-all overflow-hidden">
      {/* Background Subtle Tech Grid Accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#18F06E]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* LEFT: INSIGHT CONTENT */}
        <div className="flex items-start gap-4 max-w-3xl">
          {/* AI Icon Badge */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#18F06E]/20 to-[#29E6D0]/20 border border-[#18F06E]/40 flex items-center justify-center text-[#18F06E] shrink-0 shadow-md shadow-[#18F06E]/10 mt-1">
            <Sparkles className="w-5 h-5 text-[#18F06E] animate-pulse" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-widest text-[#18F06E] uppercase">
                VANTA AI INSIGHT
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-[#18F06E]/10 text-[#18F06E] border border-[#18F06E]/20">
                HIGH CONFIDENCE (98%)
              </span>
            </div>

            <p className="text-sm sm:text-base font-medium text-[#F5F7F7] leading-relaxed italic">
              &quot;Security posture remains strong, but credential-based attacks have increased across European endpoints in the last 24 hours.&quot;
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#8C989D]">
              <span className="font-mono-tech uppercase font-bold text-[#8C989D]">
                RECOMMENDED ACTION:
              </span>
              <span className="text-[#29E6D0] font-semibold">
                Review Frankfurt authentication events.
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: ACTION BUTTON */}
        <div className="shrink-0 self-end lg:self-center">
          <button
            onClick={handleInvestigate}
            disabled={investigating}
            className="group relative inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs sm:text-sm font-mono-tech uppercase tracking-wider shadow-lg shadow-[#18F06E]/20 hover:shadow-[#18F06E]/40 transition-all duration-200 active:scale-95 disabled:opacity-75"
          >
            <span>{investigating ? "Scanning Events..." : "Investigate"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
