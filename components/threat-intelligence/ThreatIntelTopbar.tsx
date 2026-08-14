"use client";

import React, { useState } from "react";
import { Search, Bell, Menu, RefreshCw } from "lucide-react";

interface ThreatIntelTopbarProps {
  onOpenMobileSidebar?: () => void;
  onOpenSearch?: () => void;
}

export function ThreatIntelTopbar({
  onOpenMobileSidebar,
  onOpenSearch,
}: ThreatIntelTopbarProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("8 sec ago");

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastUpdated("Just now");
    }, 500);
  };

  return (
    <header className="w-full bg-[#071016]/80 backdrop-blur-md border-b border-[rgba(245,247,247,0.08)] px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-20">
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
            THREAT INTELLIGENCE
          </h1>
          <p className="text-xs text-[#8C989D] font-normal">
            Understand emerging threats across your digital environment.
          </p>
        </div>
      </div>

      {/* RIGHT: CONTROLS & LAST UPDATED */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Refresh & Timestamp indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#03070B] border border-[rgba(245,247,247,0.08)] text-xs font-mono-tech text-[#8C989D]">
          <span>Last updated: {lastUpdated}</span>
          <button
            onClick={handleRefresh}
            className="p-0.5 text-[#18F06E] hover:text-[#29E6D0] transition-colors"
            title="Refresh feed"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        </div>

        {/* Quick Search */}
        <button
          onClick={onOpenSearch}
          className="p-2 rounded-lg bg-[#03070B] border border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:text-[#F5F7F7] hover:border-[#18F06E]/30 transition-all flex items-center gap-2"
          title="Search Intel (Cmd+K)"
        >
          <Search className="w-4 h-4 text-[#8C989D]" />
          <span className="hidden md:inline-block text-xs text-[#8C989D] pr-1">Search intel...</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            className="p-2 rounded-lg bg-[#03070B] border border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:text-[#F5F7F7] hover:border-[#18F06E]/30 transition-all relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-[#8C989D]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#18F06E]" />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-[rgba(245,247,247,0.08)]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#071016] to-[#0C1924] border border-[#18F06E]/40 flex items-center justify-center text-[#18F06E] font-mono-tech text-xs font-bold shadow-md shadow-[#18F06E]/10">
            AV
          </div>
        </div>
      </div>
    </header>
  );
}
