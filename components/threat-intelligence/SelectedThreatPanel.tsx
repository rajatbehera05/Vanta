"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Target, Activity, ArrowRight, ShieldCheck } from "lucide-react";
import { ThreatPoint } from "./GlobalThreatMap";

interface SelectedThreatPanelProps {
  threat: ThreatPoint | null;
  onClose?: () => void;
}

export function SelectedThreatPanel({ threat, onClose }: SelectedThreatPanelProps) {
  const [investigating, setInvestigating] = useState(false);

  if (!threat) return null;

  const handleAction = () => {
    setInvestigating(true);
    setTimeout(() => {
      setInvestigating(false);
      alert(`Investigating threat vector: ${threat.name} at ${threat.location}`);
    }, 600);
  };

  const getSeverityBadge = (sev: ThreatPoint["severity"]) => {
    switch (sev) {
      case "CRITICAL":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            MEDIUM
          </span>
        );
      case "LOW":
        return (
          <span className="px-2.5 py-1 rounded text-xs font-mono-tech font-bold bg-[#18F06E]/20 text-[#18F06E] border border-[#18F06E]/30">
            LOW
          </span>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.25 }}
      className="bg-[#071016] border border-[#18F06E]/30 rounded-xl p-5 sm:p-6 shadow-2xl shadow-[#18F06E]/5 relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
        {/* THREAT SUMMARY HEADER */}
        <div className="space-y-3 flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F7F7] tracking-tight">
              {threat.name}
            </h3>
            {getSeverityBadge(threat.severity)}
            <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-semibold bg-[#03070B] text-[#29E6D0] border border-[rgba(245,247,247,0.08)]">
              STATUS: {threat.severity === "CRITICAL" ? "ACTION REQUIRED" : "INVESTIGATING"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1 text-xs font-mono-tech text-[#8C989D]">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#18F06E]" />
              <span className="text-[#F5F7F7] font-semibold">{threat.location}, {threat.country}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8C989D]" />
              <span>Detected: <strong className="text-[#F5F7F7]">{threat.detectedTime}</strong></span>
            </div>

            <div className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-[#29E6D0]" />
              <span>Target: <strong className="text-[#F5F7F7]">{threat.target}</strong></span>
            </div>

            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              <span>Activity: <strong className="text-[#F5F7F7]">{threat.attempts} attempts</strong></span>
            </div>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <div className="shrink-0 self-start md:self-center">
          <button
            onClick={handleAction}
            disabled={investigating}
            className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs font-mono-tech uppercase tracking-wider shadow-lg shadow-[#18F06E]/20 hover:shadow-[#18F06E]/40 transition-all duration-200 active:scale-95 disabled:opacity-75"
          >
            <span>{investigating ? "Analyzing Vector..." : "Investigate Threat"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
