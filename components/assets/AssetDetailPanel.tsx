"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Shield, Clock, Activity, ArrowRight, Scan,
  Server, Monitor, Database, Cloud, Globe2, AlertTriangle,
} from "lucide-react";
import { Asset } from "./assetsData";

interface AssetDetailPanelProps {
  asset: Asset | null;
}

/* ── Radial / Arc gauge ── */
function ArcGauge({
  value,
  size = 80,
  stroke = 7,
  color,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color: string;
  label: string;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  // Use 270° arc (start at 225°, end at -45°)
  const arcLength = circ * 0.75;
  const filled = arcLength * (value / 100);
  const offset = circ - filled;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={size} height={size} style={{ transform: "rotate(135deg)" }}>
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(245,247,247,0.06)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circ}`}
        />
        {/* Fill */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${arcLength} ${circ}`}
          initial={{ strokeDashoffset: arcLength }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ filter: `drop-shadow(0 0 4px ${color}90)` }}
        />
        {/* Center text */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill={color}
          fontSize="14"
          fontWeight="700"
          fontFamily="'JetBrains Mono', monospace"
          style={{ transform: "rotate(-135deg)", transformOrigin: "50% 50%" }}
        >
          {value}%
        </text>
      </svg>
      <span className="text-[10px] text-[#8C989D] font-medium text-center leading-tight">{label}</span>
    </div>
  );
}

/* ── Type icon helpers ── */
const TYPE_ICONS: Record<Asset["type"], React.ElementType> = {
  Server: Server, Endpoint: Monitor, Database: Database, Cloud: Cloud, API: Globe2,
};
const TYPE_COLORS: Record<Asset["type"], string> = {
  Server: "#29E6D0", Endpoint: "#818CF8", Database: "#F59E0B", Cloud: "#38BDF8", API: "#18F06E",
};

export function AssetDetailPanel({ asset }: AssetDetailPanelProps) {
  const [scanState, setScanState] = useState<"idle" | "scanning" | "done">("idle");
  const [lastScanAsset, setLastScanAsset] = useState<string>("");

  const handleScan = () => {
    if (!asset) return;
    setScanState("scanning");
    setLastScanAsset(asset.id);
    setTimeout(() => setScanState("done"), 2500);
    setTimeout(() => setScanState("idle"), 4500);
  };

  if (!asset) {
    return (
      <div className="rounded-2xl border border-[rgba(245,247,247,0.07)] bg-[#071016] p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[420px]">
        <div className="w-14 h-14 rounded-2xl bg-[rgba(245,247,247,0.04)] border border-[rgba(245,247,247,0.07)] flex items-center justify-center">
          <Shield className="w-7 h-7 text-[rgba(245,247,247,0.15)]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[#C4CCCE]">No asset selected</p>
          <p className="text-xs text-[#8C989D] mt-1">Choose an asset from the list to inspect</p>
        </div>
      </div>
    );
  }

  const TypeIcon  = TYPE_ICONS[asset.type];
  const typeColor = TYPE_COLORS[asset.type];

  const statusConfig = {
    healthy:  { label: "Protected",  color: "#18F06E", dotGlow: "0 0 8px #18F06E" },
    warning:  { label: "At Risk",    color: "#F59E0B", dotGlow: "0 0 8px #F59E0B" },
    critical: { label: "Critical",   color: "#F43F5E", dotGlow: "0 0 8px #F43F5E" },
  }[asset.status];

  const riskColor =
    asset.riskScore <= 25 ? "#18F06E" : asset.riskScore <= 55 ? "#F59E0B" : "#F43F5E";

  const isScanning = scanState === "scanning" && lastScanAsset === asset.id;
  const scanDone   = scanState === "done"     && lastScanAsset === asset.id;

  return (
    <motion.div
      key={asset.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-2xl border border-[rgba(245,247,247,0.07)] overflow-hidden"
      style={{ background: "#071016" }}
    >
      {/* ── HEADER ── */}
      <div className="px-5 pt-5 pb-4 border-b border-[rgba(245,247,247,0.06)]">
        <div className="flex items-start gap-3.5">
          {/* Type chip */}
          <div
            className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: `${typeColor}12`, border: `1px solid ${typeColor}25` }}
          >
            <TypeIcon className="w-5 h-5" style={{ color: typeColor }} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display text-lg font-bold text-[#F5F7F7] leading-tight truncate">
                {asset.name}
              </h2>
              {/* Status badge */}
              <span
                className="shrink-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-semibold"
                style={{
                  background: `${statusConfig.color}10`,
                  border: `1px solid ${statusConfig.color}28`,
                  color: statusConfig.color,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: statusConfig.color, boxShadow: statusConfig.dotGlow }}
                />
                {statusConfig.label}
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-xs text-[#8C989D]">
              <MapPin className="w-3 h-3" style={{ color: typeColor }} />
              {asset.location}, {asset.country}
              <span className="text-[rgba(245,247,247,0.2)] mx-1">·</span>
              <span className="font-mono-tech text-[11px]">{asset.ipAddress}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* ── CORE METRICS ROW ── */}
        <div className="grid grid-cols-3 gap-3">
          {/* Risk Score */}
          <div className="rounded-xl p-3.5" style={{ background: "rgba(245,247,247,0.03)", border: "1px solid rgba(245,247,247,0.06)" }}>
            <p className="text-[10px] text-[#8C989D] font-medium tracking-wide mb-1.5">RISK SCORE</p>
            <div className="flex items-end gap-1">
              <span className="text-2xl font-bold font-mono-tech leading-none" style={{ color: riskColor }}>
                {asset.riskScore}
              </span>
              <span className="text-xs text-[#8C989D] mb-0.5">/100</span>
            </div>
            {/* Mini risk bar */}
            <div className="mt-2 h-1 rounded-full bg-[rgba(245,247,247,0.06)] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${asset.riskScore}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: riskColor }}
              />
            </div>
          </div>

          {/* Uptime */}
          <div className="rounded-xl p-3.5" style={{ background: "rgba(245,247,247,0.03)", border: "1px solid rgba(245,247,247,0.06)" }}>
            <p className="text-[10px] text-[#8C989D] font-medium tracking-wide mb-1.5">UPTIME</p>
            <span className="text-2xl font-bold font-mono-tech leading-none text-[#F5F7F7]">
              {asset.uptime}
            </span>
            <p className="text-[10px] text-[#18F06E] mt-2 flex items-center gap-1">
              <Activity className="w-2.5 h-2.5" /> Nominal
            </p>
          </div>

          {/* Threats */}
          <div className="rounded-xl p-3.5" style={{ background: "rgba(245,247,247,0.03)", border: "1px solid rgba(245,247,247,0.06)" }}>
            <p className="text-[10px] text-[#8C989D] font-medium tracking-wide mb-1.5">THREATS</p>
            <span
              className="text-2xl font-bold font-mono-tech leading-none"
              style={{ color: asset.threatsDetected === 0 ? "#18F06E" : asset.threatsDetected <= 3 ? "#F59E0B" : "#F43F5E" }}
            >
              {asset.threatsDetected}
            </span>
            <p className="text-[10px] text-[#8C989D] mt-2">Detected</p>
          </div>
        </div>

        {/* ── SECURITY HEALTH — Arc Gauges ── */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-3.5 h-3.5 text-[#8C989D]" />
            <span className="text-[11px] font-medium text-[#8C989D] tracking-wide uppercase">
              Security Health
            </span>
          </div>
          <div className="flex justify-around px-2">
            <ArcGauge
              value={asset.securityHealth}
              color={asset.securityHealth >= 80 ? "#18F06E" : asset.securityHealth >= 60 ? "#F59E0B" : "#F43F5E"}
              label="Security"
            />
            <ArcGauge
              value={asset.performanceHealth}
              color={asset.performanceHealth >= 80 ? "#29E6D0" : "#F59E0B"}
              label="Performance"
            />
            <ArcGauge
              value={asset.complianceHealth}
              color={asset.complianceHealth >= 90 ? "#18F06E" : asset.complianceHealth >= 70 ? "#F59E0B" : "#F43F5E"}
              label="Compliance"
            />
          </div>
        </div>

        {/* ── LAST SCAN ── */}
        <div className="flex items-center gap-2 text-xs text-[#8C989D]">
          <Clock className="w-3.5 h-3.5" />
          <span>Last scanned <span className="text-[#C4CCCE]">{asset.lastScan}</span></span>
        </div>

        {/* ── RECENT ACTIVITY ── */}
        <div>
          <p className="text-[11px] font-medium text-[#8C989D] uppercase tracking-wide mb-3">
            Recent Activity
          </p>
          <div className="space-y-2.5">
            {asset.recentActivity.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.06 }}
                className="flex items-start gap-3"
              >
                <span
                  className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full"
                  style={{
                    background: idx === 0 ? statusConfig.color : "rgba(245,247,247,0.2)",
                    boxShadow: idx === 0 ? statusConfig.dotGlow : "none",
                  }}
                />
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#C4CCCE]">{item.event}</span>
                  <span className="text-[11px] text-[#8C989D] ml-2 font-mono-tech">{item.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── ACTIONS ── */}
        <div className="flex items-center gap-3 pt-1">
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="group flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-xs transition-all active:scale-[0.98] disabled:opacity-70"
            style={{
              background: scanDone ? "#18F06E20" : "#18F06E",
              color: scanDone ? "#18F06E" : "#03070B",
              border: scanDone ? "1px solid #18F06E40" : "none",
              boxShadow: isScanning || scanDone ? "none" : "0 4px 16px rgba(24,240,110,0.25)",
            }}
          >
            <Scan className={`w-3.5 h-3.5 ${isScanning ? "animate-spin" : ""}`} />
            {isScanning ? "Scanning..." : scanDone ? "Scan Complete ✓" : "Scan Now"}
            {!isScanning && !scanDone && (
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            )}
          </button>

          <button
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#8C989D] hover:text-[#F5F7F7] transition-all"
            style={{
              background: "rgba(245,247,247,0.04)",
              border: "1px solid rgba(245,247,247,0.08)",
            }}
          >
            View Activity
          </button>
        </div>
      </div>
    </motion.div>
  );
}
