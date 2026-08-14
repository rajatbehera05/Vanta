"use client";

/**
 * RoutePrefetcher
 *
 * Solves the "first-click slow load" problem in Next.js.
 *
 * Next.js compiles each route on-demand when first visited.
 * This component uses router.prefetch() to trigger that compilation
 * in the background immediately when the app mounts — so by the time
 * the user clicks a nav link, the page JS is already compiled & cached.
 *
 * Renders nothing visible. Pure background work.
 */

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const ROUTES_TO_PREFETCH = [
  "/command-center",
  "/threat-intelligence",
  "/incidents",
  "/assets",
];

export function RoutePrefetcher() {
  const router = useRouter();

  useEffect(() => {
    // Stagger prefetch calls slightly so they don't all hammer the
    // dev compiler at the exact same millisecond.
    ROUTES_TO_PREFETCH.forEach((route, i) => {
      const delay = 300 + i * 400; // 300ms, 700ms, 1100ms, 1500ms
      const timer = setTimeout(() => {
        router.prefetch(route);
      }, delay);
      return () => clearTimeout(timer);
    });
  }, [router]);

  return null;
}
