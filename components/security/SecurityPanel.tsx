"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SecurityNode } from "../globe/nodeData";
import { ShieldAlert, Activity, Server, Zap, ChevronRight, AlertTriangle } from "lucide-react";

interface NodeScreenPos {
  x: number;
  y: number;
  visible: boolean;
  depth: number;
}

interface SecurityPanelProps {
  nodePositions: Map<string, NodeScreenPos>;
  activeNode: SecurityNode | null;
  onSelectNode: (node: SecurityNode) => void;
}

export function SecurityPanels({ nodePositions, activeNode, onSelectNode }: SecurityPanelProps) {
  // Retrieve target node projection coordinates for linking lines
  const frankfurtPos = nodePositions.get("node-frankfurt");
  const torontoPos = nodePositions.get("node-toronto");
  const singaporePos = nodePositions.get("node-singapore");
  const tokyoPos = nodePositions.get("node-tokyo");

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {/* 1. RISK SCORE PANEL (Top Left of Globe Area) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{
          opacity: frankfurtPos ? (frankfurtPos.visible ? 1 : 0.35) : 0.85,
        }}
        className="absolute top-[18%] left-[4%] md:left-[8%] lg:left-[50%] pointer-events-auto transition-opacity duration-500"
      >
        <div className="vanta-card p-4 rounded-xl max-w-[220px] backdrop-blur-md border border-vanta-green/30 bg-vanta-card/85 shadow-2xl group hover:border-vanta-green">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-vanta-muted mb-1.5 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-vanta-green font-bold">
              <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> RISK SCORE
            </span>
            <span className="px-1.5 py-0.5 rounded bg-vanta-green/10 text-vanta-green text-[10px] border border-vanta-green/30 font-bold">
              CRITICAL
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-vanta-text tracking-tight">92</span>
            <span className="text-sm font-mono-tech text-vanta-muted">/ 100</span>
          </div>
          <div className="w-full bg-vanta-bg/80 h-1.5 rounded-full mt-2.5 overflow-hidden border border-vanta-border">
            <div className="bg-gradient-cyber h-full rounded-full w-[92%] animate-pulse" />
          </div>
          <div className="mt-2 text-[10px] font-mono-tech text-vanta-muted flex items-center justify-between">
            <span>NODE: FRANKFURT</span>
            <span className="text-vanta-green font-bold">92% LEVEL</span>
          </div>
        </div>
      </motion.div>

      {/* 2. ACTIVE THREATS PANEL (Top Right of Globe Area) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{
          opacity: torontoPos ? (torontoPos.visible ? 1 : 0.35) : 0.85,
        }}
        className="absolute top-[26%] right-[4%] md:right-[6%] pointer-events-auto transition-opacity duration-500"
      >
        <div className="vanta-card p-4 rounded-xl max-w-[210px] backdrop-blur-md border border-vanta-cyan/30 bg-vanta-card/85 shadow-2xl group hover:border-vanta-cyan">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-vanta-muted mb-1.5 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-vanta-cyan font-bold">
              <Activity className="w-3.5 h-3.5" /> ACTIVE THREATS
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-vanta-text tracking-tight">27</span>
            <span className="text-xs font-mono-tech text-vanta-green font-semibold">+13% vs 24h</span>
          </div>
          <div className="text-[10px] font-mono-tech text-vanta-muted mt-2 border-t border-vanta-border pt-1.5 flex items-center justify-between">
            <span>REGION: AMER</span>
            <span className="text-vanta-cyan font-bold">MITIGATED</span>
          </div>
        </div>
      </motion.div>

      {/* 3. PROTECTED ASSETS PANEL (Bottom Left of Globe Area) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        style={{
          opacity: singaporePos ? (singaporePos.visible ? 1 : 0.35) : 0.85,
        }}
        className="absolute bottom-[20%] left-[4%] md:left-[6%] lg:left-[52%] pointer-events-auto transition-opacity duration-500"
      >
        <div className="vanta-card p-4 rounded-xl max-w-[220px] backdrop-blur-md border border-vanta-border bg-vanta-card/85 shadow-2xl hover:border-vanta-green/40">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-vanta-muted mb-1.5 uppercase tracking-wider">
            <span className="flex items-center gap-1.5 text-vanta-text font-bold">
              <Server className="w-3.5 h-3.5 text-vanta-green" /> PROTECTED ASSETS
            </span>
            <span className="w-2 h-2 rounded-full bg-vanta-green animate-ping" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-vanta-text tracking-tight">8,642</span>
            <span className="text-xs font-mono-tech text-vanta-green font-bold uppercase">ONLINE</span>
          </div>
          <div className="text-[10px] font-mono-tech text-vanta-muted mt-2 border-t border-vanta-border pt-1.5 flex items-center justify-between">
            <span>LATENCY: 1.4ms</span>
            <span className="text-vanta-green">100% COVERAGE</span>
          </div>
        </div>
      </motion.div>

      {/* 4. REAL-TIME THREAT ACTIVITY FEED (Bottom Right of Globe Area) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        style={{
          opacity: tokyoPos ? (tokyoPos.visible ? 1 : 0.4) : 0.85,
        }}
        className="absolute bottom-[14%] right-[4%] md:right-[6%] pointer-events-auto transition-opacity duration-500 hidden md:block"
      >
        <div className="vanta-card p-3.5 rounded-xl min-w-[240px] max-w-[270px] backdrop-blur-md border border-vanta-border bg-vanta-card/85 shadow-2xl hover:border-vanta-green/40">
          <div className="flex items-center justify-between text-[11px] font-mono-tech text-vanta-muted mb-2 uppercase tracking-wider border-b border-vanta-border pb-1.5">
            <span className="flex items-center gap-1.5 text-vanta-green font-bold">
              <Zap className="w-3.5 h-3.5 text-vanta-green" /> THREAT ACTIVITY
            </span>
            <span className="text-[10px] text-vanta-muted font-mono-tech">LIVE</span>
          </div>
          
          <div className="space-y-1.5 text-xs font-mono-tech">
            <div className="flex items-center justify-between p-1.5 rounded bg-vanta-bg/60 border border-vanta-border/50">
              <span className="text-vanta-text font-medium">Germany</span>
              <span className="text-vanta-green font-semibold text-[11px]">Malware</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-vanta-bg/60 border border-vanta-border/50">
              <span className="text-vanta-text font-medium">Singapore</span>
              <span className="text-vanta-cyan font-semibold text-[11px]">Brute Force</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-vanta-bg/60 border border-vanta-border/50">
              <span className="text-vanta-text font-medium">Canada</span>
              <span className="text-vanta-muted font-semibold text-[11px]">Phishing</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-vanta-bg/60 border border-vanta-border/50">
              <span className="text-vanta-text font-medium">Brazil</span>
              <span className="text-vanta-green font-semibold text-[11px]">Ransomware</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
