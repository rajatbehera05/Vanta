"use client";

import React from "react";
import { Search, Filter, Menu, AlertCircle } from "lucide-react";

interface IncidentsHeaderProps {
  onOpenMobileSidebar?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function IncidentsHeader({
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
}: IncidentsHeaderProps) {
  return (
    <header className="w-full bg-[#071016]/80 backdrop-blur-md border-b border-[rgba(245,247,247,0.08)] px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 z-20">
      {/* LEFT: TITLE & SUBTITLE */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 rounded-lg text-[#8C989D] hover:text-[#F5F7F7] bg-[#03070B] border border-[rgba(245,247,247,0.08)]"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F5F7F7] flex items-center gap-2">
            INCIDENTS
          </h1>
          <p className="text-xs text-[#8C989D] font-normal">
            Investigate and respond to security events across your environment.
          </p>
        </div>
      </div>

      {/* RIGHT: SEARCH, FILTER & ACTIVE STAT */}
      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 sm:w-64">
          <Search className="w-4 h-4 text-[#8C989D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search incidents or locations..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-[#03070B] border border-[rgba(245,247,247,0.08)] focus:border-[#18F06E]/40 rounded-lg pl-9 pr-3 py-1.5 text-xs font-mono-tech text-[#F5F7F7] placeholder-[#8C989D] outline-none transition-colors"
          />
        </div>

        {/* 27 Active Badge */}
        <div className="hidden xs:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-mono-tech font-semibold text-rose-400 shrink-0">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span>27 Active</span>
        </div>
      </div>
    </header>
  );
}
