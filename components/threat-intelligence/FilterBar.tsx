"use client";

import React from "react";
import { Filter, ChevronDown } from "lucide-react";

export type SeverityFilter = "ALL" | "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

interface FilterBarProps {
  selectedSeverity: SeverityFilter;
  onSelectSeverity: (sev: SeverityFilter) => void;
  threatType: string;
  onSelectThreatType: (type: string) => void;
  region: string;
  onSelectRegion: (reg: string) => void;
  timeRange: string;
  onSelectTimeRange: (tr: string) => void;
}

export function FilterBar({
  selectedSeverity,
  onSelectSeverity,
  threatType,
  onSelectThreatType,
  region,
  onSelectRegion,
  timeRange,
  onSelectTimeRange,
}: FilterBarProps) {
  const severities: SeverityFilter[] = ["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"];

  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
      {/* SEVERITY PILLS */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <div className="flex items-center gap-1.5 text-xs font-mono-tech text-[#8C989D] pr-2 border-r border-[rgba(245,247,247,0.08)]">
          <Filter className="w-3.5 h-3.5 text-[#18F06E]" />
          <span className="hidden sm:inline-block">SEVERITY:</span>
        </div>

        {severities.map((sev) => {
          const isActive = selectedSeverity === sev;
          return (
            <button
              key={sev}
              onClick={() => onSelectSeverity(sev)}
              className={`px-3 py-1 text-xs font-mono-tech font-semibold rounded-md transition-all whitespace-nowrap ${
                isActive
                  ? sev === "CRITICAL"
                    ? "bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm shadow-rose-500/10"
                    : sev === "HIGH"
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/40 shadow-sm shadow-amber-500/10"
                    : sev === "MEDIUM"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/10"
                    : sev === "LOW"
                    ? "bg-[#18F06E]/20 text-[#18F06E] border border-[#18F06E]/40 shadow-sm shadow-[#18F06E]/10"
                    : "bg-[#18F06E] text-[#03070B]"
                  : "bg-[#03070B] text-[#8C989D] border border-[rgba(245,247,247,0.06)] hover:text-[#F5F7F7] hover:border-[rgba(245,247,247,0.15)]"
              }`}
            >
              {sev}
            </button>
          );
        })}
      </div>

      {/* DROPDOWN SELECTORS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
        {/* Threat Type Dropdown */}
        <div className="relative flex-1 sm:flex-initial min-w-[130px]">
          <select
            value={threatType}
            onChange={(e) => onSelectThreatType(e.target.value)}
            className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-lg px-3 py-1.5 pr-8 text-xs font-mono-tech text-[#F5F7F7] outline-none cursor-pointer transition-colors"
          >
            <option value="ALL">All Threat Types</option>
            <option value="Credential">Credential Attacks</option>
            <option value="Malware">Malware</option>
            <option value="Phishing">Phishing</option>
            <option value="DDoS">DDoS Vectors</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#8C989D] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Region Dropdown */}
        <div className="relative flex-1 sm:flex-initial min-w-[120px]">
          <select
            value={region}
            onChange={(e) => onSelectRegion(e.target.value)}
            className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-lg px-3 py-1.5 pr-8 text-xs font-mono-tech text-[#F5F7F7] outline-none cursor-pointer transition-colors"
          >
            <option value="ALL">All Regions</option>
            <option value="Europe">Europe</option>
            <option value="East Asia">East Asia</option>
            <option value="North America">North America</option>
            <option value="South America">South America</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#8C989D] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Time Range Dropdown */}
        <div className="relative flex-1 sm:flex-initial min-w-[110px]">
          <select
            value={timeRange}
            onChange={(e) => onSelectTimeRange(e.target.value)}
            className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-lg px-3 py-1.5 pr-8 text-xs font-mono-tech text-[#F5F7F7] outline-none cursor-pointer transition-colors"
          >
            <option value="1H">Last 1 Hour</option>
            <option value="24H">Last 24 Hours</option>
            <option value="7D">Last 7 Days</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#8C989D] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
