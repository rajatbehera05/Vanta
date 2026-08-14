"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/command-center/Sidebar";
import { SearchModal } from "@/components/command-center/SearchModal";
import { IncidentsHeader } from "@/components/incidents/IncidentsHeader";
import { IncidentsSummary } from "@/components/incidents/IncidentsSummary";
import {
  IncidentsList,
  MOCK_INCIDENTS,
  Incident,
} from "@/components/incidents/IncidentsList";
import { IncidentDetailPanel } from "@/components/incidents/IncidentDetailPanel";

export default function IncidentsPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Currently Selected Incident (defaults to 1st incident)
  const [selectedIncident, setSelectedIncident] = useState<Incident>(
    MOCK_INCIDENTS[0]
  );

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
        {/* HEADER */}
        <IncidentsHeader
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
          {/* SECTION 1: SUMMARY STATS */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <IncidentsSummary />
          </motion.section>

          {/* SECTION 2: INCIDENT WORKSPACE (LEFT 55-60% LIST, RIGHT 40-45% DETAIL) */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* INCIDENT LIST (7 cols on lg -> ~58% width) */}
            <div className="lg:col-span-7 h-full">
              <IncidentsList
                selectedId={selectedIncident.id}
                onSelectIncident={setSelectedIncident}
                searchQuery={searchQuery}
              />
            </div>

            {/* SELECTED INCIDENT DETAIL PANEL (5 cols on lg -> ~42% width) */}
            <div className="lg:col-span-5 h-full sticky top-24">
              <IncidentDetailPanel incident={selectedIncident} />
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}
