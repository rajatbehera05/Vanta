"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, Plus, X } from "lucide-react";
import { Menu } from "lucide-react";
import { AssetCategory } from "./assetsData";

interface AssetsHeaderProps {
  onOpenMobileSidebar: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeCategory: AssetCategory;
  onCategoryChange: (c: AssetCategory) => void;
  onAddAsset: () => void;
}

const CATEGORIES: AssetCategory[] = [
  "ALL",
  "SERVERS",
  "ENDPOINTS",
  "DATABASES",
  "CLOUD",
  "APIs",
];

export function AssetsHeader({
  onOpenMobileSidebar,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  onAddAsset,
}: AssetsHeaderProps) {
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <header className="w-full bg-[#071016]/80 backdrop-blur-md border-b border-[rgba(245,247,247,0.08)] px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-20">
      {/* ROW 1 — Title + Actions */}
      <div className="flex items-center justify-between gap-3 mb-4">
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="md:hidden p-2 rounded-lg text-[#8C989D] hover:text-[#F5F7F7] bg-[#03070B] border border-[rgba(245,247,247,0.08)]"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F5F7F7]">
              ASSETS
            </h1>
            <p className="text-xs text-[#8C989D] font-normal hidden sm:block">
              Monitor the health and security posture of your digital
              infrastructure.
            </p>
          </div>
        </div>

        {/* RIGHT — Search + Filter + Add */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8C989D]" />
            <input
              type="text"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-[#03070B] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.16)] focus:border-[#18F06E]/40 focus:outline-none rounded-lg text-xs text-[#F5F7F7] placeholder-[#8C989D] transition-colors w-44 lg:w-56"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C989D] hover:text-[#F5F7F7]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Filter */}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`p-2 rounded-lg border text-xs font-mono-tech font-semibold flex items-center gap-1.5 transition-all ${
              filterOpen
                ? "bg-[#18F06E]/10 border-[#18F06E]/30 text-[#18F06E]"
                : "bg-[#03070B] border-[rgba(245,247,247,0.08)] text-[#8C989D] hover:text-[#F5F7F7] hover:border-[rgba(245,247,247,0.16)]"
            }`}
            title="Filter"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filter</span>
          </button>

          {/* Add Asset */}
          <button
            onClick={onAddAsset}
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18F06E] hover:bg-[#18F06E]/90 text-[#03070B] font-semibold text-xs font-mono-tech shadow-md shadow-[#18F06E]/20 hover:shadow-[#18F06E]/35 transition-all active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Add Asset</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>

      {/* ROW 2 — Category Selector */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`shrink-0 px-3 py-1 rounded-md text-[11px] font-mono-tech font-semibold tracking-wider transition-all ${
              activeCategory === cat
                ? "bg-[#18F06E]/15 text-[#18F06E] border border-[#18F06E]/30"
                : "text-[#8C989D] hover:text-[#F5F7F7] hover:bg-[rgba(245,247,247,0.04)] border border-transparent"
            }`}
          >
            {cat}
          </button>
        ))}

        {/* Mobile search pill */}
        <div className="sm:hidden ml-auto relative shrink-0">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-[#8C989D]" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-7 pr-2 py-1 bg-[#03070B] border border-[rgba(245,247,247,0.08)] rounded-md text-[11px] text-[#F5F7F7] placeholder-[#8C989D] focus:outline-none focus:border-[#18F06E]/40 w-28 transition-colors"
          />
        </div>
      </div>
    </header>
  );
}
