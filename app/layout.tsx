import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { RoutePrefetcher } from "@/components/RoutePrefetcher";

export const metadata: Metadata = {
  title: "VANTA | AI Cybersecurity Command Center",
  description: "VANTA is the AI-powered cybersecurity platform that monitors digital infrastructure, detects threats, and provides real-time global visibility. Secure Everything. See Everything.",
  keywords: ["cybersecurity", "AI threat detection", "global monitoring", "command center", "VANTA", "real-time security"],
  authors: [{ name: "VANTA Security Inc." }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-vanta-bg text-vanta-text antialiased min-h-screen selection:bg-vanta-green/20 selection:text-vanta-green overflow-x-hidden">
        {/* Silently prefetches all app routes in the background on first load */}
        <RoutePrefetcher />
        {children}
      </body>
    </html>
  );
}
