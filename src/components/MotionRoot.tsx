"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";
import { CommandPalette } from "@/components/CommandPalette";

export interface MotionRootProps {
  children: React.ReactNode;
}

export function MotionRoot({ children }: MotionRootProps) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CommandPalette showTrigger={false} />
    </MotionConfig>
  );
}
