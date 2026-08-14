"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu } from "lucide-react";

interface HeroContentProps {
  onOpenLogin: () => void;
  onOpenSignUp: () => void;
}

export function HeroContent({ onOpenLogin, onOpenSignUp }: HeroContentProps) {
  return (
    <div className="flex flex-col items-start max-w-xl z-20">
      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-vanta-card/90 border border-vanta-green/30 text-[11px] font-mono-tech text-vanta-green shadow-lg shadow-vanta-green/10 mb-6 backdrop-blur-md"
      >
        <span className="w-2 h-2 rounded-full bg-vanta-green animate-ping" />
        <span className="font-semibold tracking-wider uppercase">
          ● AI-POWERED &nbsp; ● REAL-TIME &nbsp; ● ALWAYS ON
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
      >
        <span className="block text-vanta-text">Secure Everything.</span>
        <span className="block text-vanta-green text-glow-green">See Everything.</span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-base sm:text-lg text-vanta-muted leading-relaxed mb-8 max-w-lg"
      >
        VANTA is the AI-powered cybersecurity command center that detects, analyzes and neutralizes threats in real time.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
      >
        {/* Primary CTA — triggers Sign Up */}
        <button
          onClick={onOpenSignUp}
          className="group relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-vanta-green text-vanta-bg font-semibold text-base shadow-xl shadow-vanta-green/25 hover:shadow-vanta-green/45 hover:bg-vanta-green/95 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          <span>Enter Command Center</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Secondary CTA — triggers Login */}
        <button
          onClick={onOpenLogin}
          className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-vanta-card/80 border border-vanta-border hover:border-vanta-green/40 text-vanta-text hover:text-vanta-green font-medium text-base backdrop-blur-md transition-all duration-300 hover:bg-vanta-card-hover hover:-translate-y-0.5"
        >
          <div className="w-6 h-6 rounded-full bg-vanta-green/10 flex items-center justify-center border border-vanta-green/30 group-hover:scale-110 group-hover:bg-vanta-green/20 transition-all">
            <Cpu className="w-3.5 h-3.5 text-vanta-green" />
          </div>
          <span>Threat Intelligence</span>
        </button>
      </motion.div>
    </div>
  );
}
