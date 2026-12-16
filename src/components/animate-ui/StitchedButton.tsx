"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  cn,
  REDUCED_TRANSITION,
  TACTILE_SPRING,
} from "./motion-tokens";

export type StitchedButtonVariant = "walnut" | "paper" | "oak" | "ghost";
export type StitchedButtonSize = "sm" | "md" | "lg";

interface StitchedButtonBaseProps {
  variant?: StitchedButtonVariant;
  size?: StitchedButtonSize;
  showStitch?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = StitchedButtonBaseProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
  > & {
    href?: undefined;
  };

type AnchorProps = StitchedButtonBaseProps &
  Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
  > & {
    href: string;
    external?: boolean;
  };

export type StitchedButtonProps = ButtonProps | AnchorProps;

const VARIANT_CLASSES: Record<StitchedButtonVariant, string> = {
  walnut:
    "bg-[#4E3B2B] text-[#F1ECE2] border border-[#4a3625] hover:brightness-110 shadow-[inset_0_1px_0_rgba(235,224,207,0.18),0_1px_3px_rgba(62,51,40,0.28)]",
  paper:
    "bg-[#F1ECE2] text-[#3E3328] border border-[#c6bbaa] hover:border-[#7A5A3E] shadow-[inset_0_1px_0_rgba(255,252,246,0.65),0_1px_2px_rgba(62,51,40,0.10)]",
  oak:
    "bg-[#DCC9AC] text-[#3E3328] border border-[#B8936A] hover:bg-[#CFAF86] shadow-[inset_0_1px_0_rgba(255,252,246,0.45)]",
  ghost:
    "bg-transparent text-[#3E3328] border border-transparent hover:bg-[#E7E1D6]/80 hover:border-[#CFC6B8]",
};

const VARIANT_SURFACE_STYLES: Partial<
  Record<StitchedButtonVariant, React.CSSProperties>
> = {
  walnut: {
    backgroundImage: 'url("/plates/walnut-contact-plate.png")',
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  paper: {
    backgroundImage: 'url("/plates/rag-paper-texture.png")',
    backgroundSize: "240px 240px",
    backgroundRepeat: "repeat",
  },
};

const GROOVE_STYLES: Record<StitchedButtonVariant, string> = {
  walnut: "bg-[#2C1F14]/55 shadow-[1px_0_0_rgba(220,201,172,0.26)]",
  paper: "bg-[#9E8E78]/45 shadow-[1px_0_0_rgba(255,252,246,0.75)]",
  oak: "bg-[#5E4833]/35 shadow-[1px_0_0_rgba(241,236,226,0.5)]",
  ghost: "bg-[#B8936A]/40 shadow-none",
};

const SIZE_CLASSES: Record<StitchedButtonSize, string> = {
  sm: "h-8 px-3 text-xs tracking-[0.06em]",
  md: "h-10 px-4 text-xs tracking-[0.08em]",
  lg: "h-12 px-5 text-sm tracking-[0.08em]",
};

function BindingGroove({ variant }: { variant: StitchedButtonVariant }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-2 top-1.5 bottom-1.5 w-[1px] transition-opacity duration-200",
        GROOVE_STYLES[variant]
      )}
    />
  );
}

export function StitchedButton(props: StitchedButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    variant = "walnut",
    size = "md",
    showStitch = true,
    className,
    children,
  } = props;

  const baseClassName = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-[2px] font-mono font-medium uppercase select-none transition-[filter,border-color,background-color]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
    "disabled:opacity-50 disabled:pointer-events-none",
    showStitch && "pl-4",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const surfaceStyle = VARIANT_SURFACE_STYLES[variant];

  const motionProps = prefersReducedMotion
    ? { transition: REDUCED_TRANSITION }
    : {
        whileHover: { y: -1 },
        whileTap: { scale: 0.985, y: 1 },
        transition: TACTILE_SPRING,
      };

  if (typeof props.href === "string") {
    const anchorProps = { ...props };
    const { href, external, style: incomingStyle } = anchorProps;
    delete anchorProps.variant;
    delete anchorProps.size;
    delete anchorProps.showStitch;
    delete anchorProps.className;
    delete anchorProps.children;
    delete anchorProps.external;
    delete anchorProps.style;
    const { href: _ignoredHref, ...anchorRest } = anchorProps;
    void _ignoredHref;

    const mergedStyle =
      surfaceStyle || incomingStyle
        ? { ...surfaceStyle, ...incomingStyle }
        : undefined;

    const isExternalOrDownload =
      external ||
      Boolean(anchorRest.download) ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("#");

    if (isExternalOrDownload) {
      return (
        <motion.a
          href={href}
          className={baseClassName}
          style={mergedStyle}
          {...motionProps}
          {...anchorRest}
        >
          {showStitch && <BindingGroove variant={variant} />}
          {children}
        </motion.a>
      );
    }

    return (
      <motion.span className="inline-flex" {...motionProps}>
        <Link
          href={href}
          className={baseClassName}
          style={mergedStyle}
          {...anchorRest}
        >
          {showStitch && <BindingGroove variant={variant} />}
          {children}
        </Link>
      </motion.span>
    );
  }

  const buttonProps = { ...props };
  const buttonType = buttonProps.type ?? "button";
  const incomingStyle = buttonProps.style;
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.showStitch;
  delete buttonProps.className;
  delete buttonProps.children;
  delete buttonProps.type;
  delete buttonProps.style;

  const mergedStyle =
    surfaceStyle || incomingStyle
      ? { ...surfaceStyle, ...incomingStyle }
      : undefined;

  return (
    <motion.button
      type={buttonType}
      className={baseClassName}
      style={mergedStyle}
      {...motionProps}
      {...buttonProps}
    >
      {showStitch && <BindingGroove variant={variant} />}
      {children}
    </motion.button>
  );
}
