"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, AlertCircle, Radio } from "lucide-react";

const DEMO_EVENTS = [
  { id: 1, text: "Threat detected — Frankfurt", type: "CRITICAL", time: "Just now" },
  { id: 2, text: "Credential attack blocked — Toronto", type: "SHIELD", time: "2s ago" },
  { id: 3, text: "Suspicious activity — Singapore", type: "WARNING", time: "5s ago" },
  { id: 4, text: "Malware signature identified — São Paulo", type: "CRITICAL", time: "8s ago" },
  { id: 5, text: "Zero-day payload isolated — Tokyo", type: "SHIELD", time: "12s ago" },
  { id: 6, text: "API anomaly filtered — Sydney", type: "WARNING", time: "15s ago" },
];

export function LiveActivityFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DEMO_EVENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const event = DEMO_EVENTS[currentIndex];

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-vanta-card/80 border border-vanta-green/30 backdrop-blur-md text-xs font-mono-tech shadow-lg">
      <Radio className="w-3.5 h-3.5 text-vanta-green animate-pulse" />
      <span className="text-vanta-muted uppercase tracking-wider text-[10px] hidden sm:inline">LIVE STREAM:</span>

      <AnimatePresence mode="wait">
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-2"
        >
          {event.type === "CRITICAL" ? (
            <AlertCircle className="w-3 h-3 text-vanta-green" />
          ) : (
            <ShieldCheck className="w-3 h-3 text-vanta-cyan" />
          )}
          <span className="text-vanta-text font-medium">{event.text}</span>
          <span className="text-[10px] text-vanta-muted">({event.time})</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
