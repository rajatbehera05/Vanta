"use client";

import React, { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Eye, EyeOff, Shield, ArrowRight, Loader2 } from "lucide-react";
import { CinematicEntry } from "./CinematicEntry";

type Tab = "login" | "register";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: Tab;
}

function InputField({
  icon: Icon,
  type,
  placeholder,
  value,
  onChange,
  label,
}: {
  icon: React.ElementType;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  const [showPwd, setShowPwd] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPwd ? "text" : "password") : type;

  return (
    <div>
      <label className="block text-[11px] font-mono-tech uppercase tracking-wider text-[#8C989D] mb-1.5">
        {label}
      </label>
      <div className="relative group">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C989D] group-focus-within:text-[#18F06E] transition-colors" />
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full pl-10 pr-10 py-2.5 bg-[#03070B] border border-[rgba(245,247,247,0.08)] group-focus-within:border-[#18F06E]/40 hover:border-[rgba(245,247,247,0.16)] rounded-lg text-sm text-[#F5F7F7] placeholder-[#8C989D]/60 focus:outline-none transition-all"
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPwd((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C989D] hover:text-[#F5F7F7] transition-colors"
          >
            {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}

export function AuthModal({ isOpen, onClose, defaultTab = "login" }: AuthModalProps) {
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCinematic, setShowCinematic] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  // Stable callback — won't cause CinematicEntry's useEffect to re-run
  const handleCinematicComplete = useCallback(() => {
    setShowCinematic(false);
  }, []);

  // Reset form when switching tabs
  const switchTab = (t: Tab) => {
    setTab(t);
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!email || !password) return;
      if (tab === "register" && !name) return;

      setLoading(true);

      // Step 1 — short auth delay, then mount the cinematic.
      // CinematicEntry starts at opacity:1 so it INSTANTLY covers the entire
      // screen (z-200) before we touch the modal at all.
      setTimeout(() => {
        setLoading(false);
        setSubmittedName(tab === "register" ? name : email.split("@")[0]);
        setShowCinematic(true); // covers screen immediately

        // Step 2 — now it's safe to close the modal (cinematic is already on top)
        setTimeout(() => onClose(), 400);
      }, 320);
    },
    [tab, email, password, name, onClose]
  );

  return (
    <>
      {/* THE CINEMATIC — rendered outside modal, full-screen */}
      <AnimatePresence>
        {showCinematic && (
          <CinematicEntry
            userName={submittedName}
            onComplete={handleCinematicComplete}
          />
        )}
      </AnimatePresence>

      {/* THE AUTH MODAL */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 z-[100] bg-[#03070B]/80 backdrop-blur-md"
            />

            {/* Modal card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="pointer-events-auto w-full max-w-md bg-[#071016] border border-[rgba(245,247,247,0.1)] rounded-2xl shadow-2xl shadow-black/70 overflow-hidden">

                {/* Top decorative line */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#18F06E]/50 to-transparent" />

                {/* Header */}
                <div className="relative px-6 pt-6 pb-4">
                  <button
                    onClick={onClose}
                    className="absolute right-4 top-4 p-1.5 rounded-lg text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.06)] transition-all"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Brand mark */}
                  <div className="flex items-center gap-2.5 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#18F06E] to-[#29E6D0] p-0.5 flex items-center justify-center shadow-md shadow-[#18F06E]/20">
                      <div className="w-full h-full bg-[#071016] rounded-[6px] flex items-center justify-center">
                        <Shield className="w-4 h-4 text-[#18F06E]" />
                      </div>
                    </div>
                    <div>
                      <span className="font-display font-bold text-lg tracking-wider text-[#F5F7F7]">
                        VANTA
                      </span>
                      <span className="ml-2 text-[10px] font-mono-tech text-[#18F06E] tracking-widest">
                        SECURE ACCESS
                      </span>
                    </div>
                  </div>

                  {/* Tab switcher */}
                  <div className="flex p-1 bg-[#03070B] rounded-lg border border-[rgba(245,247,247,0.06)]">
                    {(["login", "register"] as Tab[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => switchTab(t)}
                        className={`flex-1 py-2 text-xs font-mono-tech font-semibold uppercase tracking-wider rounded-md transition-all ${
                          tab === t
                            ? "bg-[#18F06E] text-[#03070B] shadow-sm"
                            : "text-[#8C989D] hover:text-[#F5F7F7]"
                        }`}
                      >
                        {t === "login" ? "Log In" : "Sign Up"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form */}
                <div className="px-6 pb-6">
                  <AnimatePresence mode="wait">
                    <motion.form
                      key={tab}
                      initial={{ opacity: 0, x: tab === "login" ? -12 : 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: tab === "login" ? 12 : -12 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      {tab === "register" && (
                        <InputField
                          icon={User}
                          type="text"
                          label="Full Name"
                          placeholder="Alex Vance"
                          value={name}
                          onChange={setName}
                        />
                      )}

                      <InputField
                        icon={Mail}
                        type="email"
                        label="Email Address"
                        placeholder="operator@vanta.ai"
                        value={email}
                        onChange={setEmail}
                      />

                      <InputField
                        icon={Lock}
                        type="password"
                        label="Password"
                        placeholder={
                          tab === "login" ? "Enter your password" : "Min. 8 characters"
                        }
                        value={password}
                        onChange={setPassword}
                      />

                      {tab === "login" && (
                        <div className="flex justify-end">
                          <button
                            type="button"
                            className="text-[11px] font-mono-tech text-[#8C989D] hover:text-[#18F06E] transition-colors"
                          >
                            Forgot password?
                          </button>
                        </div>
                      )}

                      {/* Submit CTA */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="group w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-bold text-sm font-mono-tech uppercase tracking-wider shadow-lg shadow-[#18F06E]/25 hover:shadow-[#18F06E]/40 transition-all active:scale-[0.98] disabled:opacity-70 mt-2"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Authenticating...</span>
                          </>
                        ) : (
                          <>
                            <span>
                              {tab === "login" ? "Enter VANTA" : "Create Account"}
                            </span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>

                      {/* Switch tab hint */}
                      <p className="text-center text-[11px] text-[#8C989D] font-mono-tech">
                        {tab === "login" ? (
                          <>
                            No account?{" "}
                            <button
                              type="button"
                              onClick={() => switchTab("register")}
                              className="text-[#18F06E] hover:underline font-semibold"
                            >
                              Sign Up
                            </button>
                          </>
                        ) : (
                          <>
                            Already have access?{" "}
                            <button
                              type="button"
                              onClick={() => switchTab("login")}
                              className="text-[#18F06E] hover:underline font-semibold"
                            >
                              Log In
                            </button>
                          </>
                        )}
                      </p>
                    </motion.form>
                  </AnimatePresence>
                </div>

                {/* Bottom decorative line */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#18F06E]/20 to-transparent" />

                {/* Security notice */}
                <div className="px-6 py-3 flex items-center justify-center gap-2">
                  <Shield className="w-3 h-3 text-[#8C989D]" />
                  <span className="text-[10px] font-mono-tech text-[#8C989D]">
                    End-to-end encrypted · AES-256 · Zero-knowledge
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
