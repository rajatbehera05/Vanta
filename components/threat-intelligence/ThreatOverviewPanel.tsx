"use client";

import React from "react";
import { ShieldAlert, BarChart3 } from "lucide-react";

export function ThreatOverviewPanel() {
  const threatTypes = [
    { name: "Credential Attacks", percent: 38, color: "bg-[#18F06E]" },
    { name: "Malware", percent: 27, color: "bg-[#29E6D0]" },
    { name: "Phishing", percent: 21, color: "bg-amber-400" },
    { name: "Other Vectors", percent: 14, color: "bg-rose-400" },
  ];

  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-5 sm:p-6 shadow-xl transition-all flex flex-col justify-between h-full space-y-6">
      {/* PANEL HEADER */}
      <div>
        <div className="flex items-center gap-2 pb-4 border-b border-[rgba(245,247,247,0.08)] mb-5">
          <ShieldAlert className="w-4 h-4 text-[#18F06E]" />
          <h2 className="font-display text-base font-bold tracking-tight text-[#F5F7F7]">
            THREAT OVERVIEW
          </h2>
        </div>

        {/* ACTIVE THREATS BREAKDOWN */}
        <div className="space-y-4 mb-6">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-mono-tech uppercase font-bold text-[#8C989D]">
              Active Threats
            </span>
            <span className="font-display text-3xl font-bold text-[#F5F7F7]">27</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-lg bg-[#03070B] border border-rose-500/20">
              <div className="text-[10px] font-mono-tech uppercase text-rose-400 font-bold">
                Critical
              </div>
              <div className="font-mono-tech font-bold text-lg text-[#F5F7F7] mt-0.5">
                4
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-[#03070B] border border-amber-500/20">
              <div className="text-[10px] font-mono-tech uppercase text-amber-400 font-bold">
                High
              </div>
              <div className="font-mono-tech font-bold text-lg text-[#F5F7F7] mt-0.5">
                11
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-[#03070B] border border-cyan-500/20">
              <div className="text-[10px] font-mono-tech uppercase text-cyan-400 font-bold">
                Medium
              </div>
              <div className="font-mono-tech font-bold text-lg text-[#F5F7F7] mt-0.5">
                12
              </div>
            </div>
          </div>
        </div>

        {/* TOP THREAT TYPES PROGRESS BARS */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-3.5 h-3.5 text-[#8C989D]" />
            <span className="text-xs font-mono-tech uppercase font-bold text-[#8C989D]">
              TOP THREAT TYPES
            </span>
          </div>

          <div className="space-y-3">
            {threatTypes.map((item) => (
              <div key={item.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-[#F5F7F7]">{item.name}</span>
                  <span className="text-[#8C989D] font-bold">{item.percent}%</span>
                </div>
                {/* Horizontal Progress Bar */}
                <div className="w-full h-1.5 rounded-full bg-[#03070B] overflow-hidden border border-[rgba(245,247,247,0.05)]">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-500`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="pt-4 border-t border-[rgba(245,247,247,0.08)] flex items-center justify-between text-[10px] font-mono-tech text-[#8C989D]">
        <span>Vector distribution updated</span>
        <span className="text-[#18F06E]">Real-time</span>
      </div>
    </div>
  );
}
