"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, LogIn, UserPlus } from "lucide-react";

interface NavbarProps {
  onOpenLogin?: () => void;
  onOpenSignUp?: () => void;
}

export function Navbar({ onOpenLogin, onOpenSignUp }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#03070B]/85 backdrop-blur-xl border-b border-[rgba(245,247,247,0.07)] shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* ── BRAND ── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#18F06E] to-[#29E6D0] p-0.5 flex items-center justify-center shadow-lg shadow-[#18F06E]/20 group-hover:shadow-[#18F06E]/40 transition-all">
              <div className="w-full h-full bg-[#03070B] rounded-[6px] flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#18F06E] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-bold tracking-wider text-[#F5F7F7] group-hover:text-[#18F06E] transition-colors leading-none">
                VANTA
              </span>
              <span className="text-[9px] font-mono-tech font-semibold tracking-widest text-[#18F06E]/70 leading-none mt-0.5">
                AI CYBERSECURITY
              </span>
            </div>
          </Link>

          {/* ── CENTER: STATUS BADGE ── */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071016]/80 border border-[rgba(245,247,247,0.08)] backdrop-blur-sm text-[10px] font-mono-tech text-[#8C989D]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#18F06E] animate-pulse" />
            <span>SYSTEM OPERATIONAL · 99.99% UPTIME</span>
          </motion.div>

          {/* ── RIGHT: AUTH ACTIONS ── */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {/* Log In — ghost button */}
            <button
              onClick={onOpenLogin}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#8C989D] hover:text-[#F5F7F7] border border-transparent hover:border-[rgba(245,247,247,0.1)] hover:bg-[rgba(245,247,247,0.04)] transition-all"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </button>

            {/* Sign Up — green solid */}
            <button
              onClick={onOpenSignUp}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#18F06E] text-[#03070B] font-semibold text-sm shadow-lg shadow-[#18F06E]/20 hover:shadow-[#18F06E]/40 hover:bg-[#18F06E]/90 transition-all duration-300 active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
