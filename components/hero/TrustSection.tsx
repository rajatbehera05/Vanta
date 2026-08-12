"use client";

import React from "react";
import { motion } from "framer-motion";

const TRUST_LOGOS = [
  { name: "ACME Corp", symbol: "◈ ACME" },
  { name: "NEXORA", symbol: "⬡ NEXORA" },
  { name: "PIVOT", symbol: "▲ PIVOT" },
  { name: "LUMEN", symbol: "◉ LUMEN" },
  { name: "QUANTUM", symbol: "❖ QUANTUM" },
];

export function TrustSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.0 }}
      className="mt-16 sm:mt-20 pt-8 border-t border-vanta-border/60 max-w-xl"
    >
      <p className="text-[11px] font-mono-tech text-vanta-muted tracking-widest uppercase mb-4">
        TRUSTED BY SECURITY-FIRST TEAMS
      </p>
      <div className="flex flex-wrap items-center gap-6 sm:gap-8 opacity-75">
        {TRUST_LOGOS.map((logo) => (
          <span
            key={logo.name}
            className="font-display font-bold text-sm sm:text-base text-vanta-muted hover:text-vanta-text transition-colors tracking-wider"
          >
            {logo.symbol}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
