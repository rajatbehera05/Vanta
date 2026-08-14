"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/command-center/Sidebar";
import { SearchModal } from "@/components/command-center/SearchModal";
import { ThreatIntelTopbar } from "@/components/threat-intelligence/ThreatIntelTopbar";
import { FilterBar, SeverityFilter } from "@/components/threat-intelligence/FilterBar";
import {
  GlobalThreatMap,
  MOCK_THREAT_POINTS,
  ThreatPoint,
} from "@/components/threat-intelligence/GlobalThreatMap";
import { ThreatOverviewPanel } from "@/components/threat-intelligence/ThreatOverviewPanel";
import { SelectedThreatPanel } from "@/components/threat-intelligence/SelectedThreatPanel";
import { RecentIntelligenceList } from "@/components/threat-intelligence/RecentIntelligenceList";

export default function ThreatIntelligencePage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Filters State
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("ALL");
  const [threatTypeFilter, setThreatTypeFilter] = useState<string>("ALL");
  const [regionFilter, setRegionFilter] = useState<string>("ALL");
  const [timeRangeFilter, setTimeRangeFilter] = useState<string>("24H");

  // Selected Threat State (defaults to Frankfurt)
  const [selectedThreat, setSelectedThreat] = useState<ThreatPoint | null>(
    MOCK_THREAT_POINTS[0]
  );

  const handleSelectLocation = (location: string) => {
    const found = MOCK_THREAT_POINTS.find(
      (p) => p.location.toLowerCase() === location.toLowerCase()
    );
    if (found) {
      setSelectedThreat(found);
    }
  };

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
        <ThreatIntelTopbar
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenSearch={() => setSearchModalOpen(true)}
        />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
          {/* SECTION 1: FILTER BAR */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FilterBar
              selectedSeverity={severityFilter}
              onSelectSeverity={setSeverityFilter}
              threatType={threatTypeFilter}
              onSelectThreatType={setThreatTypeFilter}
              region={regionFilter}
              onSelectRegion={setRegionFilter}
              timeRange={timeRangeFilter}
              onSelectTimeRange={setTimeRangeFilter}
            />
          </motion.section>

          {/* SECTION 2: GLOBAL THREAT MAP (MAIN FOCUS) + THREAT OVERVIEW PANEL */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            {/* Global Threat Map (8 cols on lg) */}
            <div className="lg:col-span-8 h-full">
              <GlobalThreatMap
                selectedThreat={selectedThreat}
                onSelectThreat={setSelectedThreat}
                severityFilter={severityFilter}
                threatTypeFilter={threatTypeFilter}
                regionFilter={regionFilter}
              />
            </div>

            {/* Threat Overview Panel (4 cols on lg) */}
            <div className="lg:col-span-4 h-full">
              <ThreatOverviewPanel />
            </div>
          </motion.section>

          {/* SECTION 3: SELECTED THREAT DETAIL PANEL */}
          {selectedThreat && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.15 }}
            >
              <SelectedThreatPanel threat={selectedThreat} />
            </motion.section>
          )}

          {/* SECTION 4: RECENT INTELLIGENCE */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <RecentIntelligenceList onSelectLocation={handleSelectLocation} />
          </motion.section>
        </main>
      </div>
    </div>
  );
}
