"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";

interface CinematicEntryProps {
  userName?: string;
  onComplete?: () => void;
}

// Status lines that appear sequentially below the shield
const STATUS_LINES = [
  { text: "Verifying identity...",         delay: 400  },
  { text: "Identity confirmed ✓",          delay: 900  },
  { text: "Establishing secure session...", delay: 1350 },
  { text: "Access granted ✓",              delay: 1850 },
  { text: "Loading Command Center...",     delay: 2300 },
];

const TOTAL_DURATION  = 3400; // ms before navigation
const DISSOLVE_START  = 2900;

export function CinematicEntry({ userName, onComplete }: CinematicEntryProps) {
  const router      = useRouter();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [visibleStatuses, setVisibleStatuses] = useState<number[]>([]);
  const [progress, setProgress]               = useState(0);   // 0–100
  const [dissolving, setDissolving]           = useState(false);
  const [showContent, setShowContent]         = useState(false);

  useEffect(() => {
    // Slight delay so the fade-in feels intentional
    const showTimer = setTimeout(() => setShowContent(true), 80);

    // Status lines
    const statusTimers = STATUS_LINES.map((s, i) =>
      setTimeout(() => setVisibleStatuses((p) => [...p, i]), s.delay)
    );

    // Progress bar animation — tick every 30ms
    let prog = 0;
    const progressInterval = setInterval(() => {
      prog = Math.min(prog + 100 / (DISSOLVE_START / 30), 100);
      setProgress(prog);
      if (prog >= 100) clearInterval(progressInterval);
    }, 30);

    // Dissolve
    const dissolveTimer = setTimeout(() => setDissolving(true), DISSOLVE_START);

    // Navigate
    const navTimer = setTimeout(() => {
      router.push("/command-center");
      onCompleteRef.current?.();
    }, TOTAL_DURATION);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(dissolveTimer);
      clearTimeout(navTimer);
      clearInterval(progressInterval);
      statusTimers.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      className="fixed inset-0 z-[200] bg-[#03070B] flex items-center justify-center overflow-hidden"
    >

      {/* ── BACKGROUND LAYERS ── */}
      {/* Subtle cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

      {/* Deep ambient glow — center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-[700px] h-[700px] bg-[#18F06E]/5 rounded-full blur-[110px]"
        />
      </div>

      {/* ── EXPANDING RADAR RINGS ── */}
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-[#18F06E]/20 pointer-events-none"
          initial={{ width: 80, height: 80, opacity: 0 }}
          animate={showContent ? {
            width:   [80,  600],
            height:  [80,  600],
            opacity: [0.6, 0],
          } : {}}
          transition={{
            duration: 2.4,
            delay:    0.3 + i * 0.55,
            ease:     "easeOut",
            repeat:   Infinity,
            repeatDelay: 0.8,
          }}
          style={{ boxShadow: "0 0 20px 2px rgba(24,240,110,0.06)" }}
        />
      ))}

      {/* ── MAIN CONTENT ── */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={dissolving
              ? { opacity: 0, scale: 1.06, filter: "blur(8px)" }
              : { opacity: 1, scale: 1,    filter: "blur(0px)" }
            }
            transition={{ duration: dissolving ? 0.55 : 0.45, ease: dissolving ? "easeIn" : "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-8 select-none"
          >

            {/* ── SHIELD / LOGO ── */}
            <div className="relative flex items-center justify-center">
              {/* Outer slow-spin ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute w-44 h-44 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, transparent 0%, #18F06E 30%, transparent 60%)",
                  opacity: 0.25,
                }}
              />

              {/* Inner counter-spin ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute w-32 h-32 rounded-full"
                style={{
                  background: "conic-gradient(from 180deg, transparent 0%, #29E6D0 25%, transparent 50%)",
                  opacity: 0.3,
                }}
              />

              {/* Glow halo */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute w-28 h-28 rounded-full bg-[#18F06E]/15 blur-xl"
              />

              {/* Shield icon container */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
                className="relative z-10 w-24 h-24 rounded-3xl bg-gradient-to-br from-[#18F06E]/20 to-[#29E6D0]/10 border border-[#18F06E]/30 flex items-center justify-center shadow-2xl shadow-[#18F06E]/20 backdrop-blur-sm"
              >
                <Shield className="w-12 h-12 text-[#18F06E] drop-shadow-[0_0_16px_rgba(24,240,110,0.8)]" />
              </motion.div>
            </div>

            {/* ── BRAND TEXT ── */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold tracking-[0.2em] text-[#F5F7F7]">
                VANTA
              </div>
              <div className="text-[11px] font-mono-tech tracking-[0.3em] text-[#18F06E] mt-1 uppercase">
                AI Cybersecurity Platform
              </div>
            </motion.div>

            {/* ── PROGRESS BAR ── */}
            <div className="w-64 flex flex-col gap-2">
              <div className="w-full h-[2px] bg-[rgba(245,247,247,0.06)] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(to right, #18F06E, #29E6D0)",
                    boxShadow: "0 0 12px 2px rgba(24,240,110,0.5)",
                    transition: "width 30ms linear",
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono-tech text-[#8C989D]">
                <span>Establishing secure channel</span>
                <span className="text-[#18F06E]">{Math.round(progress)}%</span>
              </div>
            </div>

            {/* ── STATUS LINES ── */}
            <div className="flex flex-col items-center gap-2 min-h-[130px]">
              {STATUS_LINES.map((s, i) => {
                const visible = visibleStatuses.includes(i);
                const isLast  = i === STATUS_LINES.length - 1;
                const isConfirm = s.text.includes("✓");
                return (
                  <AnimatePresence key={i}>
                    {visible && (
                      <motion.div
                        initial={{ opacity: 0, y: 5, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.3 }}
                        className={`flex items-center gap-2 text-xs font-mono-tech ${
                          isConfirm
                            ? "text-[#18F06E] font-semibold"
                            : isLast
                            ? "text-[#29E6D0] font-semibold"
                            : "text-[#8C989D]"
                        }`}
                      >
                        {/* Dot indicator */}
                        <span
                          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            isConfirm
                              ? "bg-[#18F06E]"
                              : isLast
                              ? "bg-[#29E6D0] animate-pulse"
                              : "bg-[#8C989D]"
                          }`}
                        />
                        {s.text}
                      </motion.div>
                    )}
                  </AnimatePresence>
                );
              })}
            </div>

            {/* ── USER GREETING ── */}
            {userName && (
              <AnimatePresence>
                {visibleStatuses.includes(3) && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center"
                  >
                    <span className="text-xs text-[#8C989D] font-mono-tech">
                      Welcome,{" "}
                    </span>
                    <span className="text-sm font-semibold font-mono-tech text-[#18F06E]">
                      {userName}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FINAL FLASH on dissolve ── */}
      <AnimatePresence>
        {dissolving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.12, 0] }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0 bg-[#18F06E] pointer-events-none z-30"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
