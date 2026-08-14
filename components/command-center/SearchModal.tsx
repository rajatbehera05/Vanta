"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ShieldAlert, Server, Cpu, ArrowRight } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled externally if needed
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickLinks = [
    { type: "Incident", title: "Zero-day payload (Tokyo)", icon: ShieldAlert, color: "text-rose-400" },
    { type: "Asset", title: "Frankfurt Authentication Cluster #01", icon: Server, color: "text-[#18F06E]" },
    { type: "AI Model", title: "VANTA Deep Packet Inspection Agent", icon: Cpu, color: "text-[#29E6D0]" },
  ];

  const filtered = query
    ? quickLinks.filter((l) => l.title.toLowerCase().includes(query.toLowerCase()))
    : quickLinks;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#03070B]/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-xl bg-[#071016] border border-[rgba(245,247,247,0.15)] rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[rgba(245,247,247,0.08)] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#18F06E]" />
          <input
            type="text"
            placeholder="Search threats, assets, logs, or AI actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-sm font-sans text-[#F5F7F7] placeholder-[#8C989D] outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-[#8C989D] hover:text-[#F5F7F7]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 max-h-80 overflow-y-auto space-y-1">
          <div className="px-3 py-1 text-[10px] font-mono-tech uppercase font-bold text-[#8C989D]">
            Quick Results
          </div>
          {filtered.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => {
                  alert(`Navigating to ${item.title}`);
                  onClose();
                }}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-[#03070B]/50 hover:bg-[#0C1924] text-left transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${item.color}`} />
                  <div>
                    <div className="text-xs font-semibold text-[#F5F7F7] group-hover:text-[#18F06E]">
                      {item.title}
                    </div>
                    <div className="text-[10px] font-mono-tech text-[#8C989D]">
                      {item.type}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8C989D] group-hover:text-[#18F06E] group-hover:translate-x-1 transition-all" />
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[rgba(245,247,247,0.08)] bg-[#03070B] flex items-center justify-between text-[10px] font-mono-tech text-[#8C989D]">
          <span>ESC to exit • ENTER to select</span>
          <span className="text-[#18F06E]">VANTA SEC-SEARCH v2.4</span>
        </div>
      </div>
    </div>
  );
}
