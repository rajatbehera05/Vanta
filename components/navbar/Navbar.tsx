"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, Shield } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Product", href: "#product" },
    { name: "Solutions", href: "#solutions" },
    { name: "Resources", href: "#resources" },
    { name: "Company", href: "#company" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-vanta-bg/85 backdrop-blur-xl border-b border-vanta-border shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* LEFT: BRAND LOGO */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vanta-green to-vanta-cyan p-0.5 flex items-center justify-center shadow-lg shadow-vanta-green/20 group-hover:shadow-vanta-green/40 transition-all">
                <div className="w-full h-full bg-vanta-bg rounded-[6px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-vanta-green group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl font-bold tracking-wider text-vanta-text group-hover:text-vanta-green transition-colors">
                  VANTA
                </span>
              </div>
            </a>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold text-vanta-green bg-vanta-green/10 border border-vanta-green/20 tracking-wider">
              AI CYBERSECURITY
            </span>
          </div>

          {/* CENTER: NAV LINKS */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-vanta-muted hover:text-vanta-text hover:text-glow-green transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* RIGHT: ACTIONS & CTA */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="#login"
              className="text-sm font-medium text-vanta-muted hover:text-vanta-text transition-colors"
            >
              Log in
            </a>
            <a
              href="#demo"
              className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-vanta-green text-vanta-bg font-semibold text-sm shadow-lg shadow-vanta-green/20 hover:shadow-vanta-green/40 hover:bg-vanta-green/90 transition-all duration-300 active:scale-95"
            >
              <span>Request Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-vanta-muted hover:text-vanta-text hover:bg-vanta-card border border-vanta-border"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-vanta-bg/95 backdrop-blur-2xl border-b border-vanta-border px-4 py-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-vanta-muted hover:text-vanta-green transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-vanta-border flex flex-col space-y-3">
                <a
                  href="#login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-2 text-sm font-medium text-vanta-muted hover:text-vanta-text"
                >
                  Log in
                </a>
                <a
                  href="#demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-vanta-green text-vanta-bg font-semibold text-sm shadow-lg shadow-vanta-green/20"
                >
                  <span>Request Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
