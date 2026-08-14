"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, TrendingUp } from "lucide-react";

export function MetricsGrid() {
  // Score percentage for SVG ring: 92 out of 100
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (92 / 100) * circumference;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {/* METRIC 1: SECURITY SCORE */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="group relative bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-xl p-5 shadow-lg transition-all duration-300 hover:shadow-[#18F06E]/10 flex items-center justify-between overflow-hidden"
      >
        <div className="flex flex-col justify-between h-full space-y-3">
          <span className="text-xs font-mono-tech uppercase font-bold tracking-widest text-[#8C989D]">
            SECURITY SCORE
          </span>

          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-bold tracking-tight text-[#F5F7F7]">
                92
              </span>
              <span className="text-sm font-mono-tech text-[#8C989D]">/ 100</span>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#18F06E]/10 border border-[#18F06E]/20 text-[11px] font-mono-tech font-semibold text-[#18F06E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#18F06E]" />
              Excellent
            </div>
          </div>
        </div>

        {/* Circular Progress Gauge */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 72 72">
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#18F06E" />
                <stop offset="100%" stopColor="#29E6D0" />
              </linearGradient>
            </defs>
            {/* Background Track */}
            <circle
              cx="36"
              cy="36"
              r={radius}
              stroke="rgba(245, 247, 247, 0.08)"
              strokeWidth="5"
              fill="transparent"
            />
            {/* Progress Arc */}
            <circle
              cx="36"
              cy="36"
              r={radius}
              stroke="url(#scoreGradient)"
              strokeWidth="5"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-mono-tech text-xs font-bold text-[#18F06E]">
            92%
          </div>
        </div>
      </motion.div>

      {/* METRIC 2: ACTIVE THREATS */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="group relative bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-amber-500/40 rounded-xl p-5 shadow-lg transition-all duration-300 hover:shadow-amber-500/10 flex items-center justify-between overflow-hidden"
      >
        <div className="flex flex-col justify-between h-full space-y-3">
          <span className="text-xs font-mono-tech uppercase font-bold tracking-widest text-[#8C989D]">
            ACTIVE THREATS
          </span>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold tracking-tight text-[#F5F7F7]">
                27
              </span>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[11px] font-mono-tech font-semibold text-amber-400">
              <TrendingUp className="w-3 h-3 text-amber-400" />
              +13% vs last 24h
            </div>
          </div>
        </div>

        {/* Warning Indicator Icon Box */}
        <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:bg-amber-500/20 group-hover:scale-105 transition-all">
          <AlertTriangle className="w-7 h-7 text-amber-400" />
        </div>
      </motion.div>

      {/* METRIC 3: PROTECTED ASSETS */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="group relative bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[#18F06E]/30 rounded-xl p-5 shadow-lg transition-all duration-300 hover:shadow-[#18F06E]/10 flex items-center justify-between overflow-hidden"
      >
        <div className="flex flex-col justify-between h-full space-y-3">
          <span className="text-xs font-mono-tech uppercase font-bold tracking-widest text-[#8C989D]">
            PROTECTED ASSETS
          </span>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold tracking-tight text-[#F5F7F7]">
                8,642
              </span>
            </div>
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#18F06E]/10 border border-[#18F06E]/20 text-[11px] font-mono-tech font-semibold text-[#18F06E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#18F06E]" />
              All online
            </div>
          </div>
        </div>

        {/* Shield Icon Box */}
        <div className="w-14 h-14 rounded-xl bg-[#18F06E]/10 border border-[#18F06E]/20 flex items-center justify-center group-hover:bg-[#18F06E]/20 group-hover:scale-105 transition-all">
          <ShieldCheck className="w-7 h-7 text-[#18F06E]" />
        </div>
      </motion.div>
    </div>
  );
}
