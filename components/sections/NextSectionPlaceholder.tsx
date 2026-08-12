"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Sparkles, Layers } from "lucide-react";

export function NextSectionPlaceholder() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-vanta-border/80 bg-vanta-card/30 backdrop-blur-md overflow-hidden">
      {/* Background Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-vanta-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vanta-card border border-vanta-green/30 text-xs font-mono-tech text-vanta-green mb-6"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>PHASE 1 LANDING PAGE COMPLETE</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-2xl sm:text-3xl font-bold text-vanta-text mb-4"
        >
          COMMAND CENTER & DEEP PLATFORM FEATURES
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-vanta-muted text-sm sm:text-base max-w-xl mx-auto font-mono-tech"
        >
          [ Interactive Product Modules, Dashboard Telemetry & Autonomous Neutralization Engine will launch in Phase 2 ]
        </motion.p>
      </div>
    </section>
  );
}
