"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin, Clock } from "lucide-react";

export type SeverityFilter = "ALL" | "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export interface Incident {
  id: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "RESOLVED";
  title: string;
  location: string;
  country: string;
  description: string;
  time: string;
  status: "INVESTIGATING" | "CONTAINED" | "MONITORING" | "RESOLVED";
  source: string;
  target: string;
  attackType: string;
  confidence: number;
  timeline: { time: string; event: string }[];
  recommendation: string;
}

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: "inc-101",
    severity: "CRITICAL",
    title: "Zero-Day Payload Detected",
    location: "Frankfurt",
    country: "Germany",
    description: "Malicious payload targeting authentication infrastructure.",
    time: "2 min ago",
    status: "INVESTIGATING",
    source: "Authentication Gateway",
    target: "Admin Infrastructure",
    attackType: "Malware / Exploit",
    confidence: 94,
    timeline: [
      { time: "14:32:08", event: "Suspicious payload detected" },
      { time: "14:32:11", event: "Payload matched threat intelligence signature" },
      { time: "14:32:14", event: "Attack isolated by VANTA" },
      { time: "14:32:19", event: "Security analyst notified" },
    ],
    recommendation: "Isolate the affected authentication gateway and rotate administrator credentials.",
  },
  {
    id: "inc-102",
    severity: "HIGH",
    title: "Credential Attack",
    location: "Singapore",
    country: "Singapore",
    description: "Multiple failed authentication attempts detected.",
    time: "8 min ago",
    status: "CONTAINED",
    source: "VPN Endpoint #08",
    target: "Employee Directory Services",
    attackType: "Credential Stuffing",
    confidence: 91,
    timeline: [
      { time: "14:26:01", event: "Surge in login requests from single IP subnet" },
      { time: "14:26:45", event: "Rate limiter triggered and IP block applied" },
      { time: "14:28:10", event: "Threat contained by automated policy" },
    ],
    recommendation: "Enforce multi-factor authentication reset for affected accounts in Singapore region.",
  },
  {
    id: "inc-103",
    severity: "HIGH",
    title: "Suspicious Privilege Escalation",
    location: "Mumbai",
    country: "India",
    description: "Unexpected administrator privilege activity.",
    time: "16 min ago",
    status: "INVESTIGATING",
    source: "IAM Role #Admin-Sec",
    target: "Production Kubernetes Cluster",
    attackType: "Privilege Escalation",
    confidence: 88,
    timeline: [
      { time: "14:18:22", event: "Unusual root token generation detected" },
      { time: "14:19:05", event: "Privilege elevation request flagged by AI engine" },
      { time: "14:20:00", event: "Audit log session locked" },
    ],
    recommendation: "Revoke temporary IAM credentials and audit active root sessions immediately.",
  },
  {
    id: "inc-104",
    severity: "MEDIUM",
    title: "Phishing Campaign",
    location: "Toronto",
    country: "Canada",
    description: "Suspicious email campaign targeting employees.",
    time: "24 min ago",
    status: "MONITORING",
    source: "External Mail Transfer Agent",
    target: "Executive Inbox Ingress",
    attackType: "Spear Phishing",
    confidence: 85,
    timeline: [
      { time: "14:10:14", event: "Phishing domain detected in email headers" },
      { time: "14:11:30", event: "Quarantine filter applied to 142 messages" },
    ],
    recommendation: "Purge quarantined messages and trigger targeted security awareness alert.",
  },
  {
    id: "inc-105",
    severity: "MEDIUM",
    title: "Malware Signature Detected",
    location: "São Paulo",
    country: "Brazil",
    description: "Suspicious executable detected on endpoint.",
    time: "31 min ago",
    status: "CONTAINED",
    source: "Endpoint #SP-904",
    target: "Local Host Storage",
    attackType: "Malware / Ransomware",
    confidence: 96,
    timeline: [
      { time: "13:52:00", event: "Unrecognized hash execution blocked by EDR" },
      { time: "13:52:12", event: "Endpoint quarantined from internal VLAN" },
    ],
    recommendation: "Perform automated endpoint disk sanitization and push updated EDR signatures.",
  },
];

interface IncidentsListProps {
  selectedId: string;
  onSelectIncident: (inc: Incident) => void;
  searchQuery: string;
}

export function IncidentsList({
  selectedId,
  onSelectIncident,
  searchQuery,
}: IncidentsListProps) {
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [timeFilter, setTimeFilter] = useState<string>("ALL");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const severities: SeverityFilter[] = ["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"];

  // Filtered List
  const filteredIncidents = MOCK_INCIDENTS.filter((inc) => {
    if (severityFilter !== "ALL" && inc.severity !== severityFilter) return false;
    if (statusFilter !== "ALL" && inc.status !== statusFilter) return false;
    if (
      searchQuery &&
      !inc.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !inc.location.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !inc.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const getSeverityBadge = (sev: Incident["severity"]) => {
    switch (sev) {
      case "CRITICAL":
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
            CRITICAL
          </span>
        );
      case "HIGH":
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30">
            HIGH
          </span>
        );
      case "MEDIUM":
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
            MEDIUM
          </span>
        );
      case "LOW":
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-[#18F06E]/15 text-[#18F06E] border border-[#18F06E]/30">
            LOW
          </span>
        );
      case "RESOLVED":
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            RESOLVED
          </span>
        );
    }
  };

  const getStatusBadge = (status: Incident["status"]) => {
    switch (status) {
      case "INVESTIGATING":
        return (
          <span className="text-[10px] font-mono-tech font-semibold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
            INVESTIGATING
          </span>
        );
      case "CONTAINED":
        return (
          <span className="text-[10px] font-mono-tech font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            CONTAINED
          </span>
        );
      case "MONITORING":
        return (
          <span className="text-[10px] font-mono-tech font-semibold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            MONITORING
          </span>
        );
      case "RESOLVED":
        return (
          <span className="text-[10px] font-mono-tech font-semibold text-[#18F06E] bg-[#18F06E]/10 px-2 py-0.5 rounded border border-[#18F06E]/20">
            RESOLVED
          </span>
        );
    }
  };

  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between h-full space-y-4">
      {/* FILTERS ROW */}
      <div className="space-y-3 pb-3 border-b border-[rgba(245,247,247,0.08)]">
        {/* Severity Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-mono-tech text-[#8C989D] uppercase font-bold pr-1">
            SEVERITY:
          </span>
          {severities.map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`px-2.5 py-1 text-[11px] font-mono-tech font-semibold rounded transition-all whitespace-nowrap ${
                severityFilter === sev
                  ? "bg-[#18F06E] text-[#03070B] shadow-sm shadow-[#18F06E]/30"
                  : "bg-[#03070B] text-[#8C989D] border border-[rgba(245,247,247,0.06)] hover:text-[#F5F7F7]"
              }`}
            >
              {sev}
            </button>
          ))}
        </div>

        {/* Dropdowns Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {/* Status */}
          <div className="relative flex-1 min-w-[100px]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded px-2.5 py-1 text-[11px] font-mono-tech text-[#F5F7F7] outline-none cursor-pointer"
            >
              <option value="ALL">Status: All</option>
              <option value="INVESTIGATING">Investigating</option>
              <option value="CONTAINED">Contained</option>
              <option value="MONITORING">Monitoring</option>
            </select>
            <ChevronDown className="w-3 h-3 text-[#8C989D] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Threat Type */}
          <div className="relative flex-1 min-w-[110px]">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded px-2.5 py-1 text-[11px] font-mono-tech text-[#F5F7F7] outline-none cursor-pointer"
            >
              <option value="ALL">Threat Type: All</option>
              <option value="Malware">Malware / Exploit</option>
              <option value="Credential">Credential Attack</option>
              <option value="Phishing">Phishing</option>
            </select>
            <ChevronDown className="w-3 h-3 text-[#8C989D] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Time */}
          <div className="relative flex-1 min-w-[90px]">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="w-full appearance-none bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded px-2.5 py-1 text-[11px] font-mono-tech text-[#F5F7F7] outline-none cursor-pointer"
            >
              <option value="ALL">Time: All</option>
              <option value="1H">Last 1H</option>
              <option value="24H">Last 24H</option>
            </select>
            <ChevronDown className="w-3 h-3 text-[#8C989D] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* INCIDENTS LIST ITEMS */}
      <div className="space-y-2.5 overflow-y-auto max-h-[600px] pr-1">
        {filteredIncidents.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono-tech text-[#8C989D]">
            No incidents match the active filters.
          </div>
        ) : (
          filteredIncidents.map((inc) => {
            const isSelected = selectedId === inc.id;
            return (
              <div
                key={inc.id}
                onClick={() => onSelectIncident(inc)}
                className={`group p-3.5 rounded-lg transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? "bg-[#03070B] border-[#18F06E]/40 shadow-md shadow-[#18F06E]/10"
                    : "bg-[#03070B]/60 border-[rgba(245,247,247,0.05)] hover:border-[rgba(245,247,247,0.15)] hover:bg-[#071016]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    {getSeverityBadge(inc.severity)}
                    <span className="font-semibold text-sm text-[#F5F7F7] group-hover:text-[#18F06E] transition-colors">
                      {inc.title}
                    </span>
                  </div>
                  {getStatusBadge(inc.status)}
                </div>

                <p className="text-xs text-[#8C989D] line-clamp-1 mb-2 font-sans">
                  {inc.description}
                </p>

                <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#8C989D]/80">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#18F06E]" />
                    <span>{inc.location}, {inc.country}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8C989D]/70" />
                    <span>{inc.time}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
