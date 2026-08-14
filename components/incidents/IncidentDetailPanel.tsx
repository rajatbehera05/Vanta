"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { Incident } from "./IncidentsList";

interface IncidentDetailPanelProps {
  incident: Incident | null;
}

export function IncidentDetailPanel({ incident }: IncidentDetailPanelProps) {
  const [isolated, setIsolated] = useState(false);
  const [resolved, setResolved] = useState(false);

  if (!incident) return null;

  const handleIsolate = () => {
    setIsolated(true);
    setTimeout(() => {
      alert(`ISOLATION ACTION ENFORCED: ${incident.source} isolated successfully.`);
    }, 400);
  };

  const handleResolve = () => {
    setResolved(true);
    setTimeout(() => {
      alert(`INCIDENT RESOLVED: Incident ${incident.id} marked as resolved.`);
    }, 400);
  };

  const getSeverityBadge = (sev: Incident["severity"]) => {
    switch (sev) {
      case "CRITICAL":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            MEDIUM
          </span>
        );
      case "LOW":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-[#18F06E]/20 text-[#18F06E] border border-[#18F06E]/30">
            LOW
          </span>
        );
      case "RESOLVED":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            RESOLVED
          </span>
        );
    }
  };

  return (
    <motion.div
      key={incident.id}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
      className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-xl p-5 sm:p-6 shadow-2xl space-y-6 flex flex-col justify-between h-full overflow-y-auto"
    >
      {/* HEADER INFO */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap pb-3 border-b border-[rgba(245,247,247,0.08)]">
          <div className="flex items-center gap-2">
            {getSeverityBadge(incident.severity)}
            <span className="text-xs font-mono-tech text-[#8C989D]">
              ID: {incident.id}
            </span>
          </div>

          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-[#03070B] text-[#29E6D0] border border-[rgba(245,247,247,0.08)]">
            STATUS: {resolved ? "RESOLVED" : incident.status}
          </span>
        </div>

        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F5F7F7] mb-2">
            {incident.title}
          </h2>
          <div className="flex items-center gap-4 text-xs font-mono-tech text-[#8C989D]">
            <span className="flex items-center gap-1 text-[#F5F7F7]">
              <MapPin className="w-3.5 h-3.5 text-[#18F06E]" />
              {incident.location}, {incident.country}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#8C989D]/70" />
              Detected {incident.time}
            </span>
          </div>
        </div>

        {/* KEY ATTRIBUTES GRID */}
        <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg bg-[#03070B]/80 border border-[rgba(245,247,247,0.06)] text-xs font-mono-tech">
          <div>
            <div className="text-[10px] text-[#8C989D] uppercase">SOURCE</div>
            <div className="font-semibold text-[#F5F7F7] mt-0.5 truncate">
              {incident.source}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#8C989D] uppercase">TARGET</div>
            <div className="font-semibold text-[#F5F7F7] mt-0.5 truncate">
              {incident.target}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#8C989D] uppercase">ATTACK TYPE</div>
            <div className="font-semibold text-[#29E6D0] mt-0.5 truncate">
              {incident.attackType}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#8C989D] uppercase">CONFIDENCE</div>
            <div className="font-semibold text-[#18F06E] mt-0.5">
              {incident.confidence}%
            </div>
          </div>
        </div>

        {/* INCIDENT TIMELINE */}
        <div>
          <div className="text-xs font-mono-tech uppercase font-bold text-[#8C989D] mb-3">
            INCIDENT TIMELINE
          </div>
          <div className="relative pl-4 space-y-3 border-l border-[rgba(245,247,247,0.08)]">
            {incident.timeline.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline Dot */}
                <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#071016] border-2 border-[#18F06E]" />
                <div className="text-xs">
                  <span className="font-mono-tech font-bold text-[#29E6D0] mr-2">
                    {item.time}
                  </span>
                  <span className="text-[#F5F7F7] font-medium">{item.event}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI RECOMMENDATION PANEL */}
        <div className="p-4 rounded-lg bg-gradient-to-r from-[#03070B] to-[#0C1924] border border-[#18F06E]/20 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#18F06E]" />
            <span className="text-xs font-mono-tech font-bold text-[#18F06E] uppercase">
              VANTA AI RECOMMENDATION
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#F5F7F7] font-medium leading-relaxed italic">
            &quot;{incident.recommendation}&quot;
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={handleIsolate}
              disabled={isolated}
              className="group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs font-mono-tech uppercase shadow-md shadow-[#18F06E]/20 transition-all active:scale-95 disabled:opacity-50"
            >
              <span>{isolated ? "Isolated" : "ISOLATE THREAT"}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={handleResolve}
              disabled={resolved}
              className="px-4 py-2 rounded-lg bg-[#071016] hover:bg-[#0C1924] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 text-xs font-mono-tech uppercase font-semibold text-[#8C989D] hover:text-[#F5F7F7] transition-all disabled:opacity-50"
            >
              {resolved ? "RESOLVED" : "MARK AS RESOLVED"}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
