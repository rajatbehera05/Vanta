"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/navbar/Navbar";
import { HeroContent } from "@/components/hero/HeroContent";
import { TrustSection } from "@/components/hero/TrustSection";
import { ScrollIndicator } from "@/components/hero/ScrollIndicator";
import { LiveActivityFeed } from "@/components/security/LiveActivityFeed";
import { SecurityPanels } from "@/components/security/SecurityPanel";
import { NextSectionPlaceholder } from "@/components/sections/NextSectionPlaceholder";
import { SecurityNode, GLOBAL_NODES } from "@/components/globe/nodeData";
import { AuthModal } from "@/components/auth/AuthModal";

// Dynamically import WebGL 3D Globe Canvas with SSR disabled
const GlobeScene = dynamic(
  () => import("@/components/globe/GlobeScene").then((mod) => mod.GlobeScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-vanta-bg text-vanta-green font-mono-tech text-xs">
        <span className="w-2 h-2 rounded-full bg-vanta-green animate-ping mr-2" />
        INITIALIZING 3D WEBGL GLOBE...
      </div>
    ),
  }
);

export default function Home() {
  const [activeNode, setActiveNode] = useState<SecurityNode | null>(GLOBAL_NODES[0]);
  const [nodePositions, setNodePositions] = useState<
    Map<string, { x: number; y: number; visible: boolean; depth: number }>
  >(new Map());

  // Auth modal state
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");

  const openLogin = () => {
    setAuthTab("login");
    setAuthOpen(true);
  };

  const openSignUp = () => {
    setAuthTab("register");
    setAuthOpen(true);
  };

  const handleSelectNode = (node: SecurityNode) => {
    setActiveNode(node);
  };

  return (
    <main className="relative min-h-screen bg-vanta-bg text-vanta-text overflow-hidden selection:bg-vanta-green/20 selection:text-vanta-green">
      {/* Subtle Background Grid & Ambient Glows */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-40 z-0" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-vanta-green/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-vanta-cyan/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Floating Navbar — auth-only buttons */}
      <Navbar onOpenLogin={openLogin} onOpenSignUp={openSignUp} />

      {/* Auth Modal + Cinematic Entry */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultTab={authTab}
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col justify-between z-10">

        {/* Top Activity Stream Bar */}
        <div className="w-full flex justify-end mb-6">
          <LiveActivityFeed />
        </div>

        {/* Hero Grid: Left Content + Right Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center flex-1">

          {/* LEFT: Hero Text & Trust Indicators */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <HeroContent onOpenLogin={openLogin} onOpenSignUp={openSignUp} />
            <TrustSection />
          </div>

          {/* RIGHT: 3D WebGL Globe */}
          <div className="lg:col-span-7 relative h-[480px] sm:h-[580px] lg:h-[680px] w-full flex items-center justify-center">
            <GlobeScene
              activeNodeId={activeNode?.id || null}
              onSelectNode={handleSelectNode}
              onNodePositionsUpdate={setNodePositions}
            />
            <SecurityPanels
              nodePositions={nodePositions}
              activeNode={activeNode}
              onSelectNode={handleSelectNode}
            />
          </div>
        </div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </section>

      {/* Section 2 */}
      <NextSectionPlaceholder />
    </main>
  );
}
