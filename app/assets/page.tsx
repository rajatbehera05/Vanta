"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "@/components/command-center/Sidebar";
import { SearchModal } from "@/components/command-center/SearchModal";
import { AssetsHeader } from "@/components/assets/AssetsHeader";
import { AssetsSummary } from "@/components/assets/AssetsSummary";
import { AssetsList } from "@/components/assets/AssetsList";
import { AssetDetailPanel } from "@/components/assets/AssetDetailPanel";
import { AddAssetModal } from "@/components/assets/AddAssetModal";
import { MOCK_ASSETS, Asset, AssetCategory } from "@/components/assets/assetsData";

export default function AssetsPage() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [addAssetOpen, setAddAssetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<AssetCategory>("ALL");
  const [selectedAsset, setSelectedAsset] = useState<Asset>(MOCK_ASSETS[0]);

  const totalAssets = 8642;
  const healthyAssets = 8421;
  const needsAttention = 221;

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

      {/* ADD ASSET MODAL */}
      <AddAssetModal
        isOpen={addAssetOpen}
        onClose={() => setAddAssetOpen(false)}
      />

      {/* MAIN APPLICATION CONTAINER */}
      <div className="flex-1 md:pl-64 flex flex-col z-10 min-w-0">
        {/* HEADER */}
        <AssetsHeader
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddAsset={() => setAddAssetOpen(true)}
        />

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1600px] w-full mx-auto">
          {/* SECTION 1: SUMMARY STATS */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AssetsSummary
              total={totalAssets}
              healthy={healthyAssets}
              needsAttention={needsAttention}
            />
          </motion.section>

          {/* SECTION 2: ASSET WORKSPACE — List (L) + Detail Panel (R) */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* ASSET LIST — 7 cols (~58%) */}
            <div className="lg:col-span-7">
              <AssetsList
                assets={MOCK_ASSETS}
                selectedId={selectedAsset.id}
                onSelectAsset={setSelectedAsset}
                category={activeCategory}
                searchQuery={searchQuery}
              />
            </div>

            {/* SELECTED ASSET DETAIL — 5 cols (~42%), sticky */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <AssetDetailPanel asset={selectedAsset} />
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}
