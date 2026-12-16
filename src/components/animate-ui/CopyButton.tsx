"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { cn, REDUCED_TRANSITION, TACTILE_SPRING } from "./motion-tokens";

export interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  variant?: "paper" | "walnut" | "subtle";
  size?: "sm" | "md";
  className?: string;
  onCopied?: (value: string) => void;
}

const VARIANT_STYLES = {
  paper:
    "border border-[#BDB2A0] bg-[#F1ECE2] text-[#3E3328] hover:bg-[#E7E1D6] hover:border-[#7A5A3E]",
  walnut:
    "border border-[#7A5A3E]/70 bg-[#4E3B2B] text-[#F1ECE2] hover:bg-[#3E3328]",
  subtle:
    "border border-transparent bg-transparent text-[#635749] hover:bg-[#E7E1D6] hover:text-[#3E3328]",
};

export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "paper",
  size = "sm",
  className,
  onCopied,
}: CopyButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopied?.(value);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context; do not throw unhandled rejection.
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `${label}: ${copiedLabel}` : label}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        transition={prefersReducedMotion ? REDUCED_TRANSITION : TACTILE_SPRING}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[2px] font-mono uppercase tracking-[0.06em] transition-colors cursor-pointer",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
          size === "sm" ? "h-8 px-2.5 text-[11px]" : "h-9 px-3.5 text-xs",
          VARIANT_STYLES[variant],
          copied &&
            variant !== "walnut" &&
            "border-[#1F6E58] text-[#1F6E58]",
          copied &&
            variant === "walnut" &&
            "border-[#DCC9AC] text-[#DCC9AC]",
          className
        )}
      >
        <span className="relative flex h-3.5 w-3.5 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { scale: 0.5, opacity: 0 }
                }
                animate={{ scale: 1, opacity: 1 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { scale: 0.5, opacity: 0 }
                }
                transition={
                  prefersReducedMotion ? REDUCED_TRANSITION : TACTILE_SPRING
                }
                className="inline-flex"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { scale: 0.7, opacity: 0 }
                }
                animate={{ scale: 1, opacity: 1 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { scale: 0.7, opacity: 0 }
                }
                transition={
                  prefersReducedMotion ? REDUCED_TRANSITION : TACTILE_SPRING
                }
                className="inline-flex"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span>{copied ? copiedLabel : label}</span>
      </motion.button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </>
  );
}
