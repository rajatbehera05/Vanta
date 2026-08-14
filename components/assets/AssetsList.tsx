"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Server, Monitor, Database, Cloud, Globe2, MapPin, Clock,
} from "lucide-react";
import { Asset, AssetCategory } from "./assetsData";

interface AssetsListProps {
  assets: Asset[];
  selectedId: string;
  onSelectAsset: (asset: Asset) => void;
  category: AssetCategory;
  searchQuery: string;
}

const TYPE_CONFIG: Record<Asset["type"], { icon: React.ElementType; color: string; bg: string }> = {
  Server:   { icon: Server,   color: "#29E6D0", bg: "rgba(41,230,208,0.1)"  },
  Endpoint: { icon: Monitor,  color: "#818CF8", bg: "rgba(129,140,248,0.1)" },
  Database: { icon: Database, color: "#F59E0B", bg: "rgba(245,158,11,0.1)"  },
  Cloud:    { icon: Cloud,    color: "#38BDF8", bg: "rgba(56,189,248,0.1)"   },
  API:      { icon: Globe2,   color: "#18F06E", bg: "rgba(24,240,110,0.1)"  },
};

const STATUS_CONFIG: Record<Asset["status"], { color: string; label: string }> = {
  healthy:  { color: "#18F06E", label: "Healthy"  },
  warning:  { color: "#F59E0B", label: "At Risk"  },
  critical: { color: "#F43F5E", label: "Critical" },
};

function getRiskBarWidth(score: number) { return `${score}%`; }
function getRiskColor(score: number) {
  if (score <= 25) return "#18F06E";
  if (score <= 55) return "#F59E0B";
  return "#F43F5E";
}

function categoryMatchesType(cat: AssetCategory, type: Asset["type"]): boolean {
  if (cat === "ALL") return true;
  const map: Partial<Record<AssetCategory, Asset["type"]>> = {
    SERVERS: "Server", ENDPOINTS: "Endpoint",
    DATABASES: "Database", CLOUD: "Cloud", APIs: "API",
  };
  return map[cat] === type;
}

export function AssetsList({ assets, selectedId, onSelectAsset, category, searchQuery }: AssetsListProps) {
  const filtered = assets.filter((a) => {
    const matchesCat = categoryMatchesType(category, a.type);
    const q = searchQuery.toLowerCase();
    return matchesCat && (!q || a.name.toLowerCase().includes(q) || a.type.toLowerCase().includes(q) || a.location.toLowerCase().includes(q));
  });

  return (
    <div className="rounded-2xl border border-[rgba(245,247,247,0.07)] overflow-hidden" style={{ background: "#071016" }}>
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-[rgba(245,247,247,0.06)] flex items-center justify-between">
        <span className="text-xs font-medium text-[#8C989D] tracking-wide">
          Asset Inventory
        </span>
        <span className="text-[11px] text-[#8C989D]">
          {filtered.length} of {assets.length} assets
        </span>
      </div>

      {/* Column headers */}
      <div className="px-5 py-2 border-b border-[rgba(245,247,247,0.04)] grid grid-cols-12 gap-3 text-[10px] font-medium text-[#8C989D] tracking-wide uppercase">
        <span className="col-span-5">Asset</span>
        <span className="col-span-3 hidden sm:block">Location</span>
        <span className="col-span-2 hidden md:block">Last Active</span>
        <span className="col-span-2 text-right">Risk</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[rgba(245,247,247,0.035)]">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-[#8C989D] text-sm">No assets match your filter.</div>
        ) : (
          filtered.map((asset, idx) => {
            const isSelected = asset.id === selectedId;
            const { icon: Icon, color: typeColor, bg: typeBg } = TYPE_CONFIG[asset.type];
            const { color: statusColor } = STATUS_CONFIG[asset.status];
            const riskColor = getRiskColor(asset.riskScore);

            return (
              <motion.button
                key={asset.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                onClick={() => onSelectAsset(asset)}
                className={`w-full text-left px-5 py-3.5 grid grid-cols-12 gap-3 items-center transition-all group relative ${
                  isSelected ? "bg-[rgba(24,240,110,0.04)]" : "hover:bg-[rgba(245,247,247,0.02)]"
                }`}
              >
                {/* Selected accent line */}
                {isSelected && (
                  <span className="absolute left-0 inset-y-0 w-[2px] bg-[#18F06E] rounded-r" />
                )}

                {/* ASSET column — col 5 */}
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  {/* Type icon chip */}
                  <div
                    className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: typeBg, border: `1px solid ${typeColor}25` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: typeColor }} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      {/* Status dot */}
                      <span
                        className="shrink-0 w-1.5 h-1.5 rounded-full"
                        style={{ background: statusColor, boxShadow: `0 0 6px ${statusColor}` }}
                      />
                      <span
                        className={`text-sm font-medium truncate transition-colors ${
                          isSelected ? "text-[#F5F7F7]" : "text-[#C4CCCE] group-hover:text-[#F5F7F7]"
                        }`}
                      >
                        {asset.name}
                      </span>
                    </div>
                    <span
                      className="text-[11px] mt-0.5 block"
                      style={{ color: typeColor, opacity: 0.85 }}
                    >
                      {asset.type}
                    </span>
                  </div>
                </div>

                {/* LOCATION — col 3 */}
                <div className="col-span-3 hidden sm:flex items-center gap-1.5 text-xs text-[#8C989D]">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{asset.location}</span>
                </div>

                {/* LAST ACTIVE — col 2 */}
                <div className="col-span-2 hidden md:flex items-center gap-1.5 text-[11px] text-[#8C989D]">
                  <Clock className="w-3 h-3 shrink-0" />
                  {asset.lastActivity}
                </div>

                {/* RISK — col 2 */}
                <div className="col-span-2 flex flex-col items-end gap-1">
                  <span className="text-sm font-semibold font-mono-tech" style={{ color: riskColor }}>
                    {asset.riskScore}
                  </span>
                  {/* Micro risk bar */}
                  <div className="w-12 h-1 rounded-full bg-[rgba(245,247,247,0.07)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: getRiskBarWidth(asset.riskScore), background: riskColor }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })
        )}
      </div>
    </div>
  );
}
