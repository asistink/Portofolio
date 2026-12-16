import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Transition } from "motion/react";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Coptic Exposed Binding motion curves & springs.
 * - Damped tactile spring for clasps, tabs, and stitched buttons.
 * - Exponential ease-out [0.16, 1, 0.3, 1] mirroring a sewn binding opening flat.
 */
export const COPTIC_EASE = [0.16, 1, 0.3, 1] as const;

export const TACTILE_SPRING: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

export const LATCH_SPRING: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 36,
  mass: 0.8,
};

export const FLAT_OPEN_TRANSITION: Transition = {
  duration: 0.32,
  ease: COPTIC_EASE,
};

export const REDUCED_TRANSITION: Transition = {
  duration: 0.01,
};
