"use client";

import { MotionConfig } from "framer-motion";

/**
 * Makes every framer-motion animation in the tree respect the visitor's OS
 * "reduce motion" setting (`prefers-reduced-motion: reduce`). With
 * `reducedMotion="user"`, transform/opacity animations are disabled and only
 * opacity-only transitions are kept.
 */
export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
