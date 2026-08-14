"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/command-center/Sidebar";
import { Topbar } from "@/components/command-center/Topbar";
import { MetricsGrid } from "@/components/command-center/MetricsGrid";
import { ThreatVisualization } from "@/components/command-center/ThreatVisualization";
import { PriorityIncidents } from "@/components/command-center/PriorityIncidents";
import { AIInsightPanel } from "@/components/command-center/AIInsightPanel";
import { SystemStatusFooter } from "@/components/command-center/SystemStatusFooter";
import { SearchModal } from "@/components/command-center/SearchModal";

export default function CommandCenterPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#03070B] text-[#F5F7F7] font-sans antialiased flex flex-col selection:bg-[#18F06E]/20 selection:text-[#18F06E]">
      {/* Background Cyber Grid Lines & Ambient Radial Glows */}
      <div className="fixed inset-0 cyber-grid pointer-events-none opacity-30 z-0" />
      <div className="fixed top-0 right-1/4 w-[600px] h-[600px] bg-[#18F06E]/5 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="fixed bottom-0 left-1/3 w-[500px] h-[500px] bg-[#29E6D0]/5 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* LEFT SIDEBAR */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* SEARCH COMMAND PALETTE MODAL */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />

      {/* MAIN APPLICATION CONTAINER */}
      <div className="flex-1 md:pl-64 flex flex-col z-10 min-w-0">
        {/* TOP BAR */}
        <Topbar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenSearch={() => setSearchModalOpen(true)}
        />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-[1600px] w-full mx-auto">
          {/* SECTION 1: THREE SECURITY METRICS ONLY */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <MetricsGrid />
          </motion.section>

          {/* SECTION 2: MAIN FOCUS (GLOBAL THREAT VISUALIZATION + PRIORITY INCIDENTS) */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Main Threat Visualization (8 cols on lg) */}
            <div className="lg:col-span-8 h-full">
              <ThreatVisualization />
            </div>

            {/* Priority Incidents Panel (4 cols on lg) */}
            <div className="lg:col-span-4 h-full">
              <PriorityIncidents />
            </div>
          </motion.section>

          {/* SECTION 3: VANTA AI INSIGHT */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <AIInsightPanel />
          </motion.section>

          {/* SECTION 4: SYSTEM STATUS ROW */}
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="pt-2"
          >
            <SystemStatusFooter />
          </motion.section>
        </main>
      </div>
    </div>
  );
}
