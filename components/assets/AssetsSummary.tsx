"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface AssetsSummaryProps {
  total: number;
  healthy: number;
  needsAttention: number;
}

interface KPICardProps {
  label: string;
  value: string;
  subtext: string;
  trend?: { direction: "up" | "down" | "neutral"; label: string };
  accentColor: string;
  borderColor: string;
  delay: number;
}

function KPICard({ label, value, subtext, trend, accentColor, borderColor, delay }: KPICardProps) {
  const TrendIcon =
    trend?.direction === "up"
      ? TrendingUp
      : trend?.direction === "down"
      ? TrendingDown
      : Minus;

  const trendColor =
    trend?.direction === "up"
      ? "#18F06E"
      : trend?.direction === "down"
      ? "#F43F5E"
      : "#8C989D";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="relative rounded-2xl overflow-hidden"
      style={{ border: `1px solid ${borderColor}` }}
    >
      {/* Subtle top gradient accent */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(to right, transparent, ${accentColor}60, transparent)` }}
      />

      {/* Card body */}
      <div
        className="relative p-5 sm:p-6"
        style={{
          background: `linear-gradient(135deg, #071016 0%, #060e12 60%, ${accentColor}06 100%)`,
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Label */}
            <p className="text-[11px] font-medium text-[#8C989D] tracking-wide uppercase mb-3">
              {label}
            </p>

            {/* Value */}
            <p
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-none"
              style={{ color: "#F5F7F7" }}
            >
              {value}
            </p>

            {/* Subtext */}
            <p className="text-xs text-[#8C989D] mt-2">{subtext}</p>
          </div>

          {/* Trend badge */}
          {trend && (
            <div
              className="shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium mt-1"
              style={{
                background: `${trendColor}12`,
                border: `1px solid ${trendColor}25`,
                color: trendColor,
              }}
            >
              <TrendIcon className="w-3.5 h-3.5" />
              <span>{trend.label}</span>
            </div>
          )}
        </div>

        {/* Bottom accent bar */}
        <div className="mt-5 h-[2px] rounded-full overflow-hidden bg-[rgba(245,247,247,0.04)]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: label === "Needs Attention" ? "2.6%" : label === "Healthy" ? "97.4%" : "100%" }}
            transition={{ duration: 1, delay: delay + 0.3, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ background: accentColor, boxShadow: `0 0 8px ${accentColor}80` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function AssetsSummary({ total, healthy, needsAttention }: AssetsSummaryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      <KPICard
        label="Total Assets"
        value={total.toLocaleString()}
        subtext="Across all regions"
        trend={{ direction: "up", label: "+47 this week" }}
        accentColor="#29E6D0"
        borderColor="rgba(41,230,208,0.12)"
        delay={0.05}
      />
      <KPICard
        label="Healthy"
        value={healthy.toLocaleString()}
        subtext={`${((healthy / total) * 100).toFixed(1)}% of fleet protected`}
        trend={{ direction: "up", label: "+12 today" }}
        accentColor="#18F06E"
        borderColor="rgba(24,240,110,0.14)"
        delay={0.1}
      />
      <KPICard
        label="Needs Attention"
        value={needsAttention.toString()}
        subtext="Requires immediate review"
        trend={{ direction: "down", label: "-3 resolved" }}
        accentColor="#F59E0B"
        borderColor="rgba(245,158,11,0.18)"
        delay={0.15}
      />
    </div>
  );
}
