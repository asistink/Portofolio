"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn, LATCH_SPRING, REDUCED_TRANSITION } from "./motion-tokens";

export interface HighlightTabItem<T extends string = string> {
  id: T;
  label: string;
  shortLabel?: string;
  badge?: string | number;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface HighlightTabsProps<T extends string = string> {
  items: ReadonlyArray<HighlightTabItem<T>>;
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel: string;
  idPrefix?: string;
  variant?: "folio" | "filter" | "walnut";
  className?: string;
  tabClassName?: string;
}

export function HighlightTabs<T extends string = string>({
  items,
  value,
  onChange,
  layoutId,
  ariaLabel,
  idPrefix,
  variant = "folio",
  className,
  tabClassName,
}: HighlightTabsProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const transition = prefersReducedMotion ? REDUCED_TRANSITION : LATCH_SPRING;

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const enabledIndices = items
      .map((item, idx) => (!item.disabled ? idx : -1))
      .filter((idx) => idx !== -1);

    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        enabledIndices[
          (pos - 1 + enabledIndices.length) % enabledIndices.length
        ];
    } else if (event.key === "Home") {
      nextIndex = enabledIndices[0];
    } else if (event.key === "End") {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetItem = items[nextIndex];
      onChange(targetItem.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  const trackClass =
    variant === "folio"
      ? "inline-flex flex-wrap gap-1 rounded-[2px] border border-[#BDB2A0] bg-[#E7E1D6] p-1"
      : variant === "walnut"
        ? "inline-flex flex-wrap gap-1 rounded-[2px] border border-[#7A5A3E]/50 bg-[#3E3328] p-1"
        : "inline-flex flex-wrap gap-1.5 border-b border-[#CFC6B8] pb-2";

  const latchClass =
    variant === "folio"
      ? "bg-[#4E3B2B] border border-[#3E3328] shadow-[0_1px_2px_rgba(62,51,40,0.18)]"
      : variant === "walnut"
        ? "bg-[#7A5A3E] border border-[#B8936A]/40"
        : "bg-[#DCC9AC] border border-[#B8936A]";

  const activeTextClass =
    variant === "folio"
      ? "text-[#F1ECE2]"
      : variant === "walnut"
        ? "text-[#F1ECE2]"
        : "text-[#3E3328]";

  const inactiveTextClass =
    variant === "walnut"
      ? "text-[#DCC9AC]/80 hover:text-[#F1ECE2]"
      : "text-[#635749] hover:text-[#3E3328]";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(trackClass, className)}
    >
      {items.map((item, index) => {
        const isActive = item.id === value;
        const tabId = idPrefix ? `${idPrefix}-tab-${item.id}` : undefined;
        const panelId = idPrefix ? `${idPrefix}-panel-${item.id}` : undefined;

        return (
          <button
            key={item.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            id={tabId}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-[2px] px-3 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
              "disabled:opacity-45 disabled:cursor-not-allowed",
              isActive ? activeTextClass : inactiveTextClass,
              tabClassName
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={transition}
                aria-hidden="true"
                className={cn("absolute inset-0 rounded-[2px]", latchClass)}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  className={cn(
                    "ml-0.5 rounded-[2px] px-1.5 py-0.5 text-[10px] leading-none tabular-nums",
                    isActive
                      ? variant === "filter"
                        ? "bg-[#4E3B2B] text-[#F1ECE2]"
                        : "bg-[#F1ECE2]/18 text-[#F1ECE2]"
                      : "bg-[#CFC6B8]/60 text-[#3E3328]"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
