"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.4 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
    >
      <span className="text-[10px] font-mono-tech text-vanta-muted tracking-widest uppercase">
        SCROLL TO EXPLORE
      </span>
      <div className="w-5 h-8 rounded-full border border-vanta-border flex items-start justify-center p-1 bg-vanta-card/50 backdrop-blur-sm">
        <motion.div
          animate={{
            y: [0, 12, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-1.5 h-1.5 rounded-full bg-vanta-green"
        />
      </div>
    </motion.div>
  );
}
