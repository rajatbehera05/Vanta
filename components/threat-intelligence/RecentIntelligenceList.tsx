"use client";

import React from "react";
import { ShieldAlert, Clock, MapPin, ArrowUpRight } from "lucide-react";

interface IntelligenceItem {
  id: string;
  event: string;
  location: string;
  time: string;
}

const RECENT_EVENTS: IntelligenceItem[] = [
  {
    id: "ri-1",
    event: "Credential attack detected",
    location: "Frankfurt",
    time: "2 min ago",
  },
  {
    id: "ri-2",
    event: "Malware signature identified",
    location: "Singapore",
    time: "6 min ago",
  },
  {
    id: "ri-3",
    event: "Suspicious login pattern",
    location: "Toronto",
    time: "11 min ago",
  },
  {
    id: "ri-4",
    event: "Phishing campaign detected",
    location: "Mumbai",
    time: "18 min ago",
  },
];

interface RecentIntelligenceListProps {
  onSelectLocation?: (location: string) => void;
}

export function RecentIntelligenceList({ onSelectLocation }: RecentIntelligenceListProps) {
  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-5 sm:p-6 shadow-xl transition-all space-y-4">
      {/* SECTION TITLE */}
      <div className="flex items-center justify-between pb-3 border-b border-[rgba(245,247,247,0.08)]">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#18F06E]" />
          <h2 className="font-display text-base font-bold tracking-tight text-[#F5F7F7]">
            RECENT INTELLIGENCE
          </h2>
        </div>
        <span className="text-[11px] font-mono-tech text-[#8C989D]">
          4 Latest Events
        </span>
      </div>

      {/* 4 RECENT EVENTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {RECENT_EVENTS.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectLocation && onSelectLocation(item.location)}
            className="group p-3.5 rounded-lg bg-[#03070B]/80 border border-[rgba(245,247,247,0.06)] hover:border-[#18F06E]/30 hover:bg-[#071016] cursor-pointer transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className="text-[11px] font-mono-tech text-[#18F06E] font-semibold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#18F06E]" />
                  {item.location}
                </span>
                <span className="text-[10px] font-mono-tech text-[#8C989D] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#8C989D]/70" />
                  {item.time}
                </span>
              </div>

              <div className="font-semibold text-xs text-[#F5F7F7] group-hover:text-[#18F06E] transition-colors">
                {item.event}
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-[rgba(245,247,247,0.04)] flex items-center justify-between text-[10px] font-mono-tech text-[#8C989D] group-hover:text-[#F5F7F7]">
              <span>View telemetry</span>
              <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#18F06E]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
