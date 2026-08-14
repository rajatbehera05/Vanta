"use client";

import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Shield, Zap, Globe2, Activity } from "lucide-react";

type Timeframe = "24H" | "7D" | "30D";

interface DataPoint {
  time: string;
  volume: number;
  mitigated: number;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  region: string;
}

const DATA_24H: DataPoint[] = [
  { time: "00:00", volume: 1240, mitigated: 1200, severity: "LOW", region: "North America" },
  { time: "03:00", volume: 1890, mitigated: 1810, severity: "MEDIUM", region: "East Asia" },
  { time: "06:00", volume: 2450, mitigated: 2380, severity: "HIGH", region: "Europe" },
  { time: "09:00", volume: 3820, mitigated: 3690, severity: "CRITICAL", region: "Europe" },
  { time: "12:00", volume: 3100, mitigated: 3020, severity: "HIGH", region: "North America" },
  { time: "15:00", volume: 4680, mitigated: 4520, severity: "CRITICAL", region: "Europe" },
  { time: "18:00", volume: 2950, mitigated: 2900, severity: "MEDIUM", region: "South America" },
  { time: "21:00", volume: 2180, mitigated: 2140, severity: "LOW", region: "East Asia" },
];

const DATA_7D: DataPoint[] = [
  { time: "Mon", volume: 18400, mitigated: 18100, severity: "HIGH", region: "Europe" },
  { time: "Tue", volume: 24200, mitigated: 23800, severity: "CRITICAL", region: "Europe" },
  { time: "Wed", volume: 21900, mitigated: 21500, severity: "HIGH", region: "North America" },
  { time: "Thu", volume: 31500, mitigated: 30900, severity: "CRITICAL", region: "East Asia" },
  { time: "Fri", volume: 28400, mitigated: 28000, severity: "HIGH", region: "Europe" },
  { time: "Sat", volume: 16200, mitigated: 16000, severity: "MEDIUM", region: "South America" },
  { time: "Sun", volume: 14800, mitigated: 14650, severity: "LOW", region: "North America" },
];

const DATA_30D: DataPoint[] = [
  { time: "Week 1", volume: 112000, mitigated: 110500, severity: "HIGH", region: "Global" },
  { time: "Week 2", volume: 148000, mitigated: 145200, severity: "CRITICAL", region: "Europe" },
  { time: "Week 3", volume: 135000, mitigated: 133400, severity: "HIGH", region: "East Asia" },
  { time: "Week 4", volume: 129000, mitigated: 127800, severity: "MEDIUM", region: "North America" },
];

export function ThreatVisualization() {
  const [timeframe, setTimeframe] = useState<Timeframe>("24H");

  const chartData =
    timeframe === "24H" ? DATA_24H : timeframe === "7D" ? DATA_7D : DATA_30D;

  const currentSummary = {
    "24H": { total: "22,310", peak: "4,680 req/s", topRegion: "Europe (Frankfurt)" },
    "7D": { total: "155,400", peak: "31,500 req/s", topRegion: "East Asia (Tokyo)" },
    "30D": { total: "524,000", peak: "148,000 req/wk", topRegion: "Europe & NA" },
  }[timeframe];

  return (
    <div className="bg-[#071016] border border-[rgba(245,247,247,0.08)] hover:border-[rgba(245,247,247,0.15)] rounded-xl p-5 sm:p-6 shadow-xl transition-all flex flex-col justify-between h-full">
      {/* HEADER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#18F06E]" />
            <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F5F7F7]">
              GLOBAL THREAT ACTIVITY
            </h2>
          </div>
          <p className="text-xs text-[#8C989D] mt-0.5">
            Real-time telemetry & mitigation volume analytics
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="inline-flex p-1 rounded-lg bg-[#03070B] border border-[rgba(245,247,247,0.08)] self-start sm:self-auto">
          {(["24H", "7D", "30D"] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs font-mono-tech font-semibold rounded-md transition-all ${
                timeframe === tf
                  ? "bg-[#18F06E] text-[#03070B] shadow-sm shadow-[#18F06E]/30"
                  : "text-[#8C989D] hover:text-[#F5F7F7]"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* QUICK STATS BAR */}
      <div className="grid grid-cols-3 gap-3 mb-6 p-3 rounded-lg bg-[#03070B]/60 border border-[rgba(245,247,247,0.05)] text-xs">
        <div>
          <div className="text-[10px] font-mono-tech uppercase text-[#8C989D]">
            Volume ({timeframe})
          </div>
          <div className="font-mono-tech font-bold text-[#F5F7F7] mt-0.5">
            {currentSummary.total}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-mono-tech uppercase text-[#8C989D]">
            Peak Load
          </div>
          <div className="font-mono-tech font-bold text-[#29E6D0] mt-0.5">
            {currentSummary.peak}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-mono-tech uppercase text-[#8C989D]">
            Top Vector Region
          </div>
          <div className="font-mono-tech font-bold text-[#18F06E] truncate mt-0.5">
            {currentSummary.topRegion}
          </div>
        </div>
      </div>

      {/* RECHARTS CHART CONTAINER */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Primary Green Gradient */}
              <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#18F06E" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#18F06E" stopOpacity={0.0} />
              </linearGradient>
              {/* Secondary Cyan Gradient */}
              <linearGradient id="mitigatedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#29E6D0" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#29E6D0" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(245, 247, 247, 0.05)"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              stroke="#8C989D"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: "rgba(245, 247, 247, 0.08)" }}
              tick={{ fill: "#8C989D" }}
            />

            <YAxis
              stroke="#8C989D"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#8C989D" }}
              tickFormatter={(value) =>
                value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value
              }
            />

            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as DataPoint;
                  return (
                    <div className="bg-[#071016] border border-[#18F06E]/30 rounded-lg p-3 shadow-2xl backdrop-blur-md font-mono-tech text-xs space-y-1.5 min-w-[170px]">
                      <div className="text-[10px] text-[#8C989D] border-b border-[rgba(245,247,247,0.08)] pb-1 flex justify-between items-center">
                        <span>TIME: {data.time}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                            data.severity === "CRITICAL"
                              ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                              : data.severity === "HIGH"
                              ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                              : "bg-[#18F06E]/20 text-[#18F06E]"
                          }`}
                        >
                          {data.severity}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[#F5F7F7]">
                        <span className="text-[#8C989D]">Total Threats:</span>
                        <span className="font-bold text-[#18F06E]">
                          {data.volume.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[#F5F7F7]">
                        <span className="text-[#8C989D]">Mitigated:</span>
                        <span className="font-bold text-[#29E6D0]">
                          {data.mitigated.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-[#8C989D] pt-1 border-t border-[rgba(245,247,247,0.08)]">
                        <span>Region:</span>
                        <span className="text-[#F5F7F7]">{data.region}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="volume"
              stroke="#18F06E"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#volumeGradient)"
              activeDot={{
                r: 5,
                fill: "#18F06E",
                stroke: "#03070B",
                strokeWidth: 2,
              }}
            />

            <Area
              type="monotone"
              dataKey="mitigated"
              stroke="#29E6D0"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#mitigatedGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
