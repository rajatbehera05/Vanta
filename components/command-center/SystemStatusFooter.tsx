"use client";

import React from "react";

export function SystemStatusFooter() {
  const statuses = [
    { label: "THREAT ENGINE ONLINE", active: true },
    { label: "AI ANALYSIS ONLINE", active: true },
    { label: "NETWORK MONITORING ONLINE", active: true },
    { label: "LAST SYNC 8 SEC AGO", active: true, isSync: true },
  ];

  return (
    <footer className="py-4 border-t border-[rgba(245,247,247,0.06)] bg-[#03070B]/40">
      <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-6 text-[11px] font-mono-tech text-[#8C989D]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {statuses.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                {item.active && (
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      item.isSync ? "bg-[#29E6D0]" : "bg-[#18F06E]"
                    }`}
                  />
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    item.isSync ? "bg-[#29E6D0]" : "bg-[#18F06E]"
                  }`}
                />
              </span>
              <span className={item.isSync ? "text-[#8C989D]" : "text-[#F5F7F7]/80"}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="text-[10px] text-[#8C989D]/60 tracking-wider uppercase">
          VANTA OPERATIONAL PLATFORM v4.2.0 • ENCRYPTED SECURE CHANNEL
        </div>
      </div>
    </footer>
  );
}
