"use client";

import React from "react";
import { motion } from "framer-motion";

export function IncidentsSummary() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {/* STAT 1: CRITICAL */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-[#071016] border border-rose-500/25 hover:border-rose-500/40 rounded-xl p-4 sm:p-5 shadow-lg transition-all"
      >
        <div className="flex flex-col justify-between h-full">
          <span className="text-[11px] font-mono-tech uppercase font-bold tracking-widest text-rose-400">
            CRITICAL
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7F7]">
              4
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping hidden sm:block" />
          </div>
        </div>
      </motion.div>

      {/* STAT 2: ACTIVE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="bg-[#071016] border border-amber-500/25 hover:border-amber-500/40 rounded-xl p-4 sm:p-5 shadow-lg transition-all"
      >
        <div className="flex flex-col justify-between h-full">
          <span className="text-[11px] font-mono-tech uppercase font-bold tracking-widest text-amber-400">
            ACTIVE
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7F7]">
              17
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-400 hidden sm:block" />
          </div>
        </div>
      </motion.div>

      {/* STAT 3: RESOLVED */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-[#071016] border border-[#18F06E]/25 hover:border-[#18F06E]/40 rounded-xl p-4 sm:p-5 shadow-lg transition-all"
      >
        <div className="flex flex-col justify-between h-full">
          <span className="text-[11px] font-mono-tech uppercase font-bold tracking-widest text-[#18F06E]">
            RESOLVED
          </span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7F7]">
              126
            </span>
            <span className="w-2 h-2 rounded-full bg-[#18F06E] hidden sm:block" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
