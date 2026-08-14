"use client";

import React, { useState } from "react";
import { MapPin, ShieldAlert, Radio } from "lucide-react";
import { SeverityFilter } from "./FilterBar";

export interface ThreatPoint {
  id: string;
  name: string;
  location: string;
  country: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  threatType: "Credential" | "Malware" | "Phishing" | "DDoS";
  region: "Europe" | "East Asia" | "North America" | "South America";
  cx: number; // SVG X coordinate on 1000x500 map
  cy: number; // SVG Y coordinate on 1000x500 map
  detectedTime: string;
  target: string;
  attempts: number;
}

export const MOCK_THREAT_POINTS: ThreatPoint[] = [
  {
    id: "th-frankfurt",
    name: "CREDENTIAL ATTACK",
    location: "Frankfurt",
    country: "Germany",
    severity: "HIGH",
    threatType: "Credential",
    region: "Europe",
    cx: 515,
    cy: 175,
    detectedTime: "2 minutes ago",
    target: "Authentication Services",
    attempts: 47,
  },
  {
    id: "th-tokyo",
    name: "ZERO-DAY PAYLOAD EXPLOIT",
    location: "Tokyo",
    country: "Japan",
    severity: "CRITICAL",
    threatType: "Malware",
    region: "East Asia",
    cx: 840,
    cy: 210,
    detectedTime: "12 seconds ago",
    target: "Edge Gateway Node #04",
    attempts: 128,
  },
  {
    id: "th-toronto",
    name: "SUSPICIOUS AUTH PATTERN",
    location: "Toronto",
    country: "Canada",
    severity: "MEDIUM",
    threatType: "Credential",
    region: "North America",
    cx: 280,
    cy: 170,
    detectedTime: "11 minutes ago",
    target: "API Gateway East",
    attempts: 19,
  },
  {
    id: "th-[#saopaulo]",
    name: "BOTNET RECONNAISSANCE",
    location: "São Paulo",
    country: "Brazil",
    severity: "LOW",
    threatType: "Phishing",
    region: "South America",
    cx: 375,
    cy: 375,
    detectedTime: "24 minutes ago",
    target: "Mail Transfer Agent",
    attempts: 8,
  },
  {
    id: "th-mumbai",
    name: "DISTRIBUTED PHISHING SYNDICATE",
    location: "Mumbai",
    country: "India",
    severity: "HIGH",
    threatType: "Phishing",
    region: "East Asia",
    cx: 690,
    cy: 250,
    detectedTime: "18 minutes ago",
    target: "Employee IAM Portal",
    attempts: 63,
  },
  {
    id: "th-singapore",
    name: "MALWARE SIGNATURE DETECTED",
    location: "Singapore",
    country: "Singapore",
    severity: "CRITICAL",
    threatType: "Malware",
    region: "East Asia",
    cx: 775,
    cy: 295,
    detectedTime: "6 minutes ago",
    target: "DB Cluster Primary",
    attempts: 94,
  },
  {
    id: "th-newyork",
    name: "DDOS REFLECTION WAVE",
    location: "New York",
    country: "United States",
    severity: "MEDIUM",
    threatType: "DDoS",
    region: "North America",
    cx: 295,
    cy: 195,
    detectedTime: "14 minutes ago",
    target: "CDN Ingress Proxy",
    attempts: 310,
  },
  {
    id: "th-miami",
    name: "CREDENTIAL STUFFING",
    location: "Miami",
    country: "United States",
    severity: "LOW",
    threatType: "Credential",
    region: "North America",
    cx: 290,
    cy: 235,
    detectedTime: "32 minutes ago",
    target: "VPN Gateway",
    attempts: 12,
  },
];

// Attack Connection Paths
interface AttackConnection {
  from: string;
  to: string;
  fromCoords: [number, number];
  toCoords: [number, number];
}

const ATTACK_CONNECTIONS: AttackConnection[] = [
  { from: "Frankfurt", to: "Mumbai", fromCoords: [515, 175], toCoords: [690, 250] },
  { from: "Tokyo", to: "Singapore", fromCoords: [840, 210], toCoords: [775, 295] },
  { from: "Toronto", to: "New York", fromCoords: [280, 170], toCoords: [295, 195] },
  { from: "São Paulo", to: "Miami", fromCoords: [375, 375], toCoords: [290, 235] },
];

interface GlobalThreatMapProps {
  selectedThreat: ThreatPoint | null;
  onSelectThreat: (threat: ThreatPoint) => void;
  severityFilter: SeverityFilter;
  threatTypeFilter: string;
  regionFilter: string;
}

export function GlobalThreatMap({
  selectedThreat,
  onSelectThreat,
  severityFilter,
  threatTypeFilter,
  regionFilter,
}: GlobalThreatMapProps) {
  const [hoveredPoint, setHoveredPoint] = useState<ThreatPoint | null>(null);

  // Filter threat points based on current selections
  const filteredPoints = MOCK_THREAT_POINTS.filter((pt) => {
    if (severityFilter !== "ALL" && pt.severity !== severityFilter) return false;
    if (threatTypeFilter !== "ALL" && pt.threatType !== threatTypeFilter) return false;
    if (regionFilter !== "ALL" && pt.region !== regionFilter) return false;
    return true;
  });

  const getSeverityColor = (sev: ThreatPoint["severity"]) => {
    switch (sev) {
      case "CRITICAL":
        return "#EF4444"; // Red
      case "HIGH":
        return "#F59E0B"; // Orange
      case "MEDIUM":
        return "#29E6D0"; // Cyan
      case "LOW":
        return "#18F06E"; // Green
    }
  };

  return (
    <div className="relative bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-4 sm:p-5 shadow-2xl transition-all flex flex-col justify-between h-full overflow-hidden select-none">
      {/* MAP TITLE & STATUS OVERLAY */}
      <div className="flex items-center justify-between mb-2 z-10">
        <div className="flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#18F06E] animate-pulse" />
          <span className="font-display text-sm font-bold tracking-widest text-[#F5F7F7] uppercase">
            GLOBAL THREAT MAP
          </span>
        </div>
        <div className="text-[11px] font-mono-tech text-[#8C989D] flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#EF4444]" /> Critical
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> High
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#29E6D0]" /> Moderate
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#18F06E]" /> Low
          </span>
        </div>
      </div>

      {/* SVG WORLD MAP projection CONTAINER */}
      <div className="relative w-full aspect-[2/1] min-h-[300px] sm:min-h-[380px] bg-[#03070B] rounded-lg border border-[rgba(245,247,247,0.05)] overflow-hidden flex items-center justify-center">
        {/* Subtle grid background */}
        <div className="absolute inset-0 cyber-grid opacity-25 pointer-events-none" />

        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full object-contain"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Glow Filter for Threat Nodes */}
            <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Arc Path Animated Gradient */}
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#18F06E" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#29E6D0" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* WORLD CONTINENTS MAP SHAPES (Simplified High-Tech SVG Paths) */}
          <g fill="rgba(140, 152, 157, 0.08)" stroke="rgba(245, 247, 247, 0.12)" strokeWidth="0.8">
            {/* North America */}
            <path d="M 120 100 Q 180 80, 260 90 T 320 130 T 290 220 T 240 260 T 160 210 T 100 150 Z" />
            {/* Greenland */}
            <path d="M 340 50 Q 380 40, 420 50 T 400 90 T 350 80 Z" />
            {/* South America */}
            <path d="M 310 270 Q 360 280, 390 330 T 360 440 T 310 420 T 290 340 Z" />
            {/* Europe */}
            <path d="M 470 110 Q 530 100, 570 120 T 560 180 T 490 190 T 460 140 Z" />
            {/* Africa */}
            <path d="M 460 200 Q 540 200, 570 260 T 540 370 T 470 360 T 440 260 Z" />
            {/* Asia */}
            <path d="M 580 100 Q 720 80, 880 120 T 910 240 T 780 280 T 620 220 Z" />
            {/* Australia */}
            <path d="M 780 340 Q 860 330, 890 370 T 840 430 T 770 400 Z" />
          </g>

          {/* ATTACK CONNECTION LINES (Curved Bezier Arcs) */}
          <g>
            {ATTACK_CONNECTIONS.map((conn, idx) => {
              const [x1, y1] = conn.fromCoords;
              const [x2, y2] = conn.toCoords;
              // Control point for arc curve
              const cx = (x1 + x2) / 2;
              const cy = Math.min(y1, y2) - 40;
              const pathD = `M ${x1} ${y1} Q ${cx} ${cy}, ${x2} ${y2}`;

              return (
                <g key={idx}>
                  {/* Subtle Arc Background */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="rgba(41, 230, 208, 0.25)"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />

                  {/* Moving Attack Pulse Circle */}
                  <circle r="3" fill="#18F06E">
                    <animateMotion path={pathD} dur={`${3 + idx * 0.8}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}
          </g>

          {/* THREAT NODES */}
          {filteredPoints.map((pt) => {
            const isSelected = selectedThreat?.id === pt.id;
            const isHovered = hoveredPoint?.id === pt.id;
            const color = getSeverityColor(pt.severity);

            return (
              <g
                key={pt.id}
                transform={`translate(${pt.cx}, ${pt.cy})`}
                className="cursor-pointer group"
                onClick={() => onSelectThreat(pt)}
                onMouseEnter={() => setHoveredPoint(pt)}
                onMouseLeave={() => setHoveredPoint(null)}
              >
                {/* Outer Pulsing Aura */}
                <circle
                  r={isSelected ? "14" : "10"}
                  fill={color}
                  opacity="0.25"
                  className="animate-ping"
                />

                {/* Node Ring */}
                <circle
                  r={isSelected ? "8" : isHovered ? "7" : "5"}
                  fill={color}
                  filter="url(#nodeGlow)"
                  stroke="#03070B"
                  strokeWidth="1.5"
                  className="transition-all duration-200"
                />

                {/* Center Core */}
                <circle r="2" fill="#F5F7F7" />

                {/* Location Label (visible on hover or when selected) */}
                {(isHovered || isSelected) && (
                  <g transform="translate(0, -16)">
                    <rect
                      x="-40"
                      y="-16"
                      width="80"
                      height="18"
                      rx="4"
                      fill="#071016"
                      stroke={color}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fill="#F5F7F7"
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      fontWeight="bold"
                    >
                      {pt.location}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* FOOTER LEGEND / METRIC NOTE */}
      <div className="mt-3 flex items-center justify-between text-[11px] font-mono-tech text-[#8C989D]">
        <span>● Active telemetry connection • 4 Live attack vectors</span>
        <span className="text-[#18F06E]">
          Click any threat node for full telemetry analysis
        </span>
      </div>
    </div>
  );
}
