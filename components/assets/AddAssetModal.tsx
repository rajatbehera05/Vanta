"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Server, Monitor, Database, Cloud, Globe2, Check } from "lucide-react";

interface AddAssetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ASSET_TYPES = [
  { label: "Server", icon: Server },
  { label: "Endpoint", icon: Monitor },
  { label: "Database", icon: Database },
  { label: "Cloud", icon: Cloud },
  { label: "API", icon: Globe2 },
] as const;

export function AddAssetModal({ isOpen, onClose }: AddAssetModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [assetName, setAssetName] = useState("");
  const [assetLocation, setAssetLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setStep(1);
      setSelectedType(null);
      setAssetName("");
      setAssetLocation("");
      setSubmitted(false);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#03070B]/75 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md bg-[#071016] border border-[rgba(245,247,247,0.12)] rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[rgba(245,247,247,0.08)] flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-[#F5F7F7] tracking-tight">
                    Add New Asset
                  </h3>
                  <p className="text-[11px] text-[#8C989D] mt-0.5 font-mono-tech">
                    {submitted ? "Provisioning asset..." : `Step ${step} of 2`}
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="p-1.5 rounded-lg text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.06)] transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-5">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center py-6 gap-3 text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#18F06E]/15 border border-[#18F06E]/40 flex items-center justify-center shadow-lg shadow-[#18F06E]/10">
                        <Check className="w-6 h-6 text-[#18F06E]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#F5F7F7] text-sm">{assetName || "New Asset"}</p>
                        <p className="text-xs text-[#8C989D] mt-0.5">
                          Asset registered and being onboarded to VANTA.
                        </p>
                      </div>
                    </motion.div>
                  ) : step === 1 ? (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p className="text-xs text-[#8C989D] mb-4">
                        What type of asset are you adding?
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {ASSET_TYPES.map(({ label, icon: Icon }) => (
                          <button
                            key={label}
                            onClick={() => setSelectedType(label)}
                            className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-xs font-mono-tech font-semibold transition-all ${
                              selectedType === label
                                ? "bg-[#18F06E]/10 border-[#18F06E]/40 text-[#18F06E]"
                                : "border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:border-[rgba(245,247,247,0.16)] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.03)]"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            {label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="step2"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[11px] font-mono-tech uppercase text-[#8C989D] mb-1.5 tracking-wider">
                          Asset Name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          required
                          value={assetName}
                          onChange={(e) => setAssetName(e.target.value)}
                          placeholder={`e.g. ${selectedType} — Primary`}
                          className="w-full bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.16)] focus:border-[#18F06E]/40 focus:outline-none rounded-lg px-3 py-2 text-sm text-[#F5F7F7] placeholder-[#8C989D] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono-tech uppercase text-[#8C989D] mb-1.5 tracking-wider">
                          Location
                        </label>
                        <input
                          value={assetLocation}
                          onChange={(e) => setAssetLocation(e.target.value)}
                          placeholder="e.g. Singapore, AWS us-east-1"
                          className="w-full bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.16)] focus:border-[#18F06E]/40 focus:outline-none rounded-lg px-3 py-2 text-sm text-[#F5F7F7] placeholder-[#8C989D] transition-colors"
                        />
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {!submitted && (
                <div className="px-6 pb-5 flex items-center justify-between gap-3">
                  {step === 2 ? (
                    <button
                      onClick={() => setStep(1)}
                      className="text-xs font-mono-tech text-[#8C989D] hover:text-[#F5F7F7] transition-colors"
                    >
                      ← Back
                    </button>
                  ) : (
                    <button
                      onClick={handleClose}
                      className="text-xs font-mono-tech text-[#8C989D] hover:text-[#F5F7F7] transition-colors"
                    >
                      Cancel
                    </button>
                  )}

                  {step === 1 ? (
                    <button
                      disabled={!selectedType}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs font-mono-tech uppercase shadow-md shadow-[#18F06E]/20 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <span>Continue</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={!assetName}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs font-mono-tech uppercase shadow-md shadow-[#18F06E]/20 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Register Asset</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
