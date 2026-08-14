"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  ShieldAlert,
  AlertTriangle,
  Server,
  Cpu,
  BarChart2,
  Layers,
  Settings,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ mobileOpen = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  const mainNav = [
    { name: "Command Center", href: "/command-center", icon: LayoutDashboard },
    { name: "Threat Intelligence", href: "/threat-intelligence", icon: ShieldAlert },
    { name: "Incidents", href: "/incidents", icon: AlertTriangle, badge: "4" },
    { name: "Assets", href: "/assets", icon: Server },
    { name: "AI Analyst", href: "#ai-analyst", icon: Cpu },
    { name: "Analytics", href: "#analytics", icon: BarChart2 },
  ];

  const secondaryNav = [
    { name: "Integrations", href: "#integrations", icon: Layers },
    { name: "Settings", href: "#settings", icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#071016] border-r border-[rgba(245,247,247,0.08)] select-none">
      {/* BRAND HEADER */}
      <div className="p-6 flex items-center justify-between border-b border-[rgba(245,247,247,0.08)]">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#18F06E] to-[#29E6D0] p-0.5 flex items-center justify-center shadow-md shadow-[#18F06E]/20 group-hover:shadow-[#18F06E]/40 transition-all">
            <div className="w-full h-full bg-[#03070B] rounded-[6px] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#18F06E]" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-wider text-[#F5F7F7] group-hover:text-[#18F06E] transition-colors">
              VANTA
            </span>
            <span className="text-[10px] font-mono-tech font-semibold tracking-widest text-[#18F06E] -mt-1">
              AI CYBERSECURITY
            </span>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 rounded-lg text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.05)]"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* MAIN NAVIGATION LINKS */}
      <div className="flex-1 px-3 py-6 overflow-y-auto space-y-6">
        <div>
          <div className="px-3 mb-2 text-[10px] font-mono-tech uppercase font-semibold text-[#8C989D]/70 tracking-widest">
            Core Modules
          </div>
          <nav className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon;
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  prefetch={true}
                  className={`group relative flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    isCurrent
                      ? "bg-[#18F06E]/10 text-[#18F06E] border border-[#18F06E]/25 shadow-sm shadow-[#18F06E]/10"
                      : "text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.04)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isCurrent
                          ? "text-[#18F06E]"
                          : "text-[#8C989D] group-hover:text-[#F5F7F7]"
                      }`}
                    />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono-tech font-bold rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                      {item.badge}
                    </span>
                  )}
                  {isCurrent && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#18F06E] rounded-r" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <div className="px-3 mb-2 text-[10px] font-mono-tech uppercase font-semibold text-[#8C989D]/70 tracking-widest">
            System
          </div>
          <nav className="space-y-1">
            {secondaryNav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.04)] transition-all"
                >
                  <Icon className="w-4 h-4 text-[#8C989D] group-hover:text-[#F5F7F7] transition-colors" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* FOOTER STATUS */}
      <div className="p-4 border-t border-[rgba(245,247,247,0.08)] bg-[#03070B]/50">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#071016] border border-[rgba(245,247,247,0.06)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18F06E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#18F06E]"></span>
          </span>
          <span className="text-[11px] font-mono-tech font-semibold text-[#18F06E] tracking-wider uppercase">
            SYSTEM OPERATIONAL
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed) */}
      <aside className="hidden md:block w-64 fixed top-0 bottom-0 left-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#03070B]/80 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-64 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
