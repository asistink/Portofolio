"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn, COPTIC_EASE, REDUCED_TRANSITION } from "./motion-tokens";

export type SlidingMetricTone = "default" | "verified" | "amber" | "walnut";

export interface SlidingMetricProps {
  label: string;
  value: string | number;
  sublabel?: string;
  tone?: SlidingMetricTone;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const VALUE_TONE_CLASSES: Record<SlidingMetricTone, string> = {
  default: "text-[#3E3328]",
  verified: "text-[#1F6E58]",
  amber: "text-[#9A5B13]",
  walnut: "text-[#4E3B2B]",
};

const VALUE_SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "text-base sm:text-lg",
  md: "text-xl sm:text-2xl",
  lg: "text-2xl sm:text-3xl",
};

export function SlidingMetric({
  label,
  value,
  sublabel,
  tone = "default",
  size = "md",
  className,
}: SlidingMetricProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayValue = String(value);

  return (
    <div
      className={cn(
        "flex flex-col justify-between border border-[#CFC6B8] bg-[#F1ECE2] px-3.5 py-3",
        className
      )}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[#635749]">
        {label}
      </span>

      <div className="relative mt-1.5 overflow-hidden">
        <motion.div
          key={displayValue}
          initial={
            prefersReducedMotion ? false : { opacity: 0.6, y: 4 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? REDUCED_TRANSITION
              : { duration: 0.22, ease: COPTIC_EASE }
          }
          className={cn(
            "font-mono font-semibold tracking-tight tabular-nums",
            VALUE_SIZE_CLASSES[size],
            VALUE_TONE_CLASSES[tone]
          )}
        >
          {displayValue}
        </motion.div>
      </div>

      {sublabel && (
        <span className="mt-1 font-mono text-[11px] leading-snug text-[#635749]">
          {sublabel}
        </span>
      )}
    </div>
  );
}
