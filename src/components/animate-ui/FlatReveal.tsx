"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  cn,
  FLAT_OPEN_TRANSITION,
  REDUCED_TRANSITION,
} from "./motion-tokens";

export interface FlatRevealProps {
  /**
   * When provided (boolean), acts as a collapsible flat-opening binding panel.
   * When omitted, renders content visible by default (never trapped at opacity: 0)
   * with a subtle tactile settle animation on mount/key change.
   */
  isOpen?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export function FlatReveal({
  isOpen,
  id,
  className,
  children,
}: FlatRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? REDUCED_TRANSITION
    : FLAT_OPEN_TRANSITION;

  if (typeof isOpen === "boolean") {
    return (
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            key="flat-panel"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { height: 0, opacity: 0.92, y: -4 }
            }
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { height: 0, opacity: 0, y: -4 }
            }
            transition={transition}
            className={cn("overflow-hidden", className)}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Always-visible folio surface: never traps content at opacity: 0 if JS fails or reduced motion is on.
  return (
    <motion.div
      id={id}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
