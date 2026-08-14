"use client";

import React, { useState } from "react";
import { Search, Bell, Menu, ShieldCheck, User } from "lucide-react";

interface TopbarProps {
  onOpenMobileSidebar?: () => void;
  onOpenSearch?: () => void;
}

export function Topbar({ onOpenMobileSidebar, onOpenSearch }: TopbarProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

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
            COMMAND CENTER
          </h1>
          <p className="text-xs text-[#8C989D] font-normal">
            Real-time overview of your security posture.
          </p>
        </div>
      </div>

      {/* RIGHT: CONTROLS & PROFILE */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Status Badge */}
        <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#18F06E]/10 border border-[#18F06E]/20 text-xs font-mono-tech font-medium text-[#18F06E]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#18F06E] animate-pulse" />
          <span>All Systems Operational</span>
        </div>

        {/* Search Icon */}
        <button
          onClick={onOpenSearch}
          className="p-2 rounded-lg bg-[#03070B] border border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:text-[#F5F7F7] hover:border-[#18F06E]/30 transition-all flex items-center gap-2 group"
          title="Search (Cmd+K)"
        >
          <Search className="w-4 h-4 text-[#8C989D] group-hover:text-[#18F06E] transition-colors" />
          <span className="hidden md:inline-block text-xs text-[#8C989D] pr-1">Search...</span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono-tech text-[#8C989D]/70 bg-[rgba(245,247,247,0.05)] rounded border border-[rgba(245,247,247,0.08)]">
            ⌘K
          </kbd>
        </button>

        {/* Notification Icon */}
        <div className="relative">
          <button
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="p-2 rounded-lg bg-[#03070B] border border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:text-[#F5F7F7] hover:border-[#18F06E]/30 transition-all relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-[#8C989D]" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#18F06E]" />
          </button>

          {/* Quick Notification Dropdown */}
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-[#071016] border border-[rgba(245,247,247,0.12)] rounded-xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b border-[rgba(245,247,247,0.08)] pb-2 mb-3">
                <span className="text-xs font-mono-tech font-bold uppercase text-[#F5F7F7]">
                  Alerts & Notifications
                </span>
                <span className="text-[10px] font-mono-tech text-[#18F06E] bg-[#18F06E]/10 px-2 py-0.5 rounded">
                  2 New
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded bg-[#03070B] border border-rose-500/20 text-[#F5F7F7]">
                  <div className="font-semibold text-rose-400">Zero-day payload detected</div>
                  <div className="text-[11px] text-[#8C989D]">Tokyo Node #04 • 12 sec ago</div>
                </div>
                <div className="p-2 rounded bg-[#03070B] border border-amber-500/20 text-[#F5F7F7]">
                  <div className="font-semibold text-amber-400">Credential surge alert</div>
                  <div className="text-[11px] text-[#8C989D]">Frankfurt Node #01 • 2 min ago</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-[rgba(245,247,247,0.08)]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#071016] to-[#0C1924] border border-[#18F06E]/40 flex items-center justify-center text-[#18F06E] font-mono-tech text-xs font-bold shadow-md shadow-[#18F06E]/10">
            AV
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="text-xs font-semibold text-[#F5F7F7] leading-tight">
              Alex Vance
            </span>
            <span className="text-[10px] font-mono-tech text-[#8C989D] leading-tight">
              Lead SecOps
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
