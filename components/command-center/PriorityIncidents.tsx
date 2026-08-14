"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, ShieldAlert } from "lucide-react";

interface IncidentItem {
  id: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  incident: string;
  location: string;
  time: string;
}

const INCIDENTS: IncidentItem[] = [
  {
    id: "inc-1",
    severity: "CRITICAL",
    incident: "Zero-day payload",
    location: "Tokyo",
    time: "12 sec ago",
  },
  {
    id: "inc-2",
    severity: "HIGH",
    incident: "Credential attack",
    location: "Frankfurt",
    time: "2 min ago",
  },
  {
    id: "inc-3",
    severity: "MEDIUM",
    incident: "Phishing campaign",
    location: "Toronto",
    time: "8 min ago",
  },
];

export function PriorityIncidents() {
  const getSeverityBadge = (severity: IncidentItem["severity"]) => {
    switch (severity) {
      case "CRITICAL":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            MEDIUM
          </span>
        );
    }
  };

  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-5 sm:p-6 shadow-xl transition-all flex flex-col justify-between h-full">
      {/* PANEL HEADER */}
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-[rgba(245,247,247,0.08)] mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <h2 className="font-display text-base font-bold tracking-tight text-[#F5F7F7]">
              PRIORITY INCIDENTS
            </h2>
          </div>

          <Link
            href="/incidents"
            className="group text-xs font-mono-tech text-[#18F06E] hover:text-[#29E6D0] inline-flex items-center gap-1 transition-colors"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 3 INCIDENT CARDS */}
        <div className="space-y-3">
          {INCIDENTS.map((item) => (
            <div
              key={item.id}
              className="group p-3.5 rounded-lg bg-[#03070B]/80 border border-[rgba(245,247,247,0.06)] hover:border-[#18F06E]/30 hover:bg-[#071016] transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                {getSeverityBadge(item.severity)}
                <div className="flex items-center gap-1 text-[11px] font-mono-tech text-[#8C989D]">
                  <Clock className="w-3 h-3 text-[#8C989D]/70" />
                  <span>{item.time}</span>
                </div>
              </div>

              <div className="font-semibold text-sm text-[#F5F7F7] group-hover:text-[#18F06E] transition-colors mb-1.5">
                {item.incident}
              </div>

              <div className="flex items-center justify-between text-xs text-[#8C989D]">
                <div className="flex items-center gap-1 text-[11px] font-mono-tech">
                  <MapPin className="w-3 h-3 text-[#8C989D]/70" />
                  <span>{item.location} Node</span>
                </div>

                <button className="text-[11px] font-mono-tech text-[#8C989D] group-hover:text-[#F5F7F7] underline underline-offset-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Inspect →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="pt-4 border-t border-[rgba(245,247,247,0.08)] mt-4 flex items-center justify-between text-[11px] font-mono-tech text-[#8C989D]">
        <span>Auto-triaged by VANTA AI</span>
        <span className="text-[#18F06E]">● 3 Active</span>
      </div>
    </div>
  );
}
