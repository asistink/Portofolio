"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Command,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Search,
  X,
  Check,
} from "lucide-react";
import type { Profile, Project } from "@/contracts/portfolio.schema";
import {
  profile as defaultProfile,
  projects as defaultProjects,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { COPTIC_EASE, REDUCED_TRANSITION } from "./animate-ui";

export interface CommandPaletteProps {
  profileData?: Profile;
  projectItems?: ReadonlyArray<Project>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  showTrigger?: boolean;
  triggerClassName?: string;
  onNavigate?: (href: string) => void;
}

interface PaletteCommand {
  id: string;
  group: "Case Studies" | "Folio Sections" | "Direct Actions";
  title: string;
  subtitle: string;
  keywords: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  actionType: "navigate" | "copy-email";
}

export function CommandPalette({
  profileData = defaultProfile,
  projectItems = defaultProjects,
  open: controlledOpen,
  onOpenChange,
  showTrigger = false,
  triggerClassName,
  onNavigate,
}: CommandPaletteProps) {
  const prefersReducedMotion = useReducedMotion();
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [copiedNotice, setCopiedNotice] = React.useState(false);
  const isOpen = controlledOpen ?? uncontrolledOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (next) {
        setQuery("");
        setActiveIndex(0);
        setCopiedNotice(false);
      }
      if (controlledOpen === undefined) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  const allCommands = React.useMemo<PaletteCommand[]>(() => {
    const projectCommands: PaletteCommand[] = projectItems.map((project) => ({
      id: `project-${project.slug}`,
      group: "Case Studies",
      title: `${project.indexLabel} · ${project.title}`,
      subtitle: `${project.category} — ${project.subtitle}`,
      keywords: `${project.slug} ${project.shortTitle} ${project.category} ${project.techStack.join(" ")}`,
      href: `/projects/${project.slug}`,
      actionType: "navigate",
    }));

    const sectionCommands: PaletteCommand[] = [
      {
        id: "section-qa-workbench",
        group: "Folio Sections",
        title: "Interactive QA Workbench",
        subtitle: "SEPSES 4-stage pipeline, k6 load/RTO, SIAKAD RBAC, IEEE 829/730",
        keywords: "workbench qa lab k6 rto rbac sepses panenmas",
        href: "/#qa-workbench",
        actionType: "navigate",
      },
      {
        id: "section-projects",
        group: "Folio Sections",
        title: "Case Study Register",
        subtitle: "Filterable case studies across 5 verified engineering projects",
        keywords: "projects case studies register portfolio",
        href: "/#projects",
        actionType: "navigate",
      },
      {
        id: "section-skills",
        group: "Folio Sections",
        title: "QA & Systems Skill Matrix",
        subtitle: "Proof-mapped testing, database, API, and infra skills",
        keywords: "skills competencies matrix pytest k6 sql go flutter",
        href: "/#skills",
        actionType: "navigate",
      },
      {
        id: "section-experience",
        group: "Folio Sections",
        title: "Experience & Education",
        subtitle: "SEPSES Capstone, OmahTI UGM, MultiTenantLab, UGM CS '24",
        keywords: "experience education omahti ugm capstone",
        href: "/#experience",
        actionType: "navigate",
      },
    ];

    const actionCommands: PaletteCommand[] = [
      {
        id: "action-download-cv",
        group: "Direct Actions",
        title: "Download CV PDF",
        subtitle: "ATS-friendly Software Engineering & QA Intern CV (Ardi)",
        keywords: "cv resume pdf download internship",
        href: profileData.cvPdfPath,
        download: true,
        actionType: "navigate",
      },
      {
        id: "action-copy-email",
        group: "Direct Actions",
        title: "Copy Email Address",
        subtitle: profileData.email,
        keywords: `copy email contact mail ${profileData.email}`,
        actionType: "copy-email",
      },
      {
        id: "action-github",
        group: "Direct Actions",
        title: "Open GitHub Profile",
        subtitle: profileData.githubUrl,
        keywords: "github asistink repositories code",
        href: profileData.githubUrl,
        external: true,
        actionType: "navigate",
      },
      {
        id: "action-linkedin",
        group: "Direct Actions",
        title: "Open LinkedIn Profile",
        subtitle: profileData.linkedinUrl,
        keywords: "linkedin profile network ardi",
        href: profileData.linkedinUrl,
        external: true,
        actionType: "navigate",
      },
    ];

    return [...projectCommands, ...sectionCommands, ...actionCommands];
  }, [profileData, projectItems]);

  const filteredCommands = React.useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return allCommands;
    return allCommands.filter((cmd) =>
      `${cmd.title} ${cmd.subtitle} ${cmd.keywords}`
        .toLowerCase()
        .includes(trimmed)
    );
  }, [allCommands, query]);

  const safeActiveIndex =
    filteredCommands.length === 0
      ? 0
      : Math.min(activeIndex, filteredCommands.length - 1);

  // Global Cmd/Ctrl + K shortcut
  React.useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setOpen(!isOpen);
      } else if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, [isOpen, setOpen]);

  // Focus management and restoration
  React.useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      // Focus search input synchronously on next frame so screen readers & keyboard users land inside dialog immediately
      const raf = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      inputRef.current?.focus();
      return () => cancelAnimationFrame(raf);
    }

    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  const executeCommand = React.useCallback(
    async (cmd: PaletteCommand) => {
      if (cmd.actionType === "copy-email") {
        try {
          await navigator.clipboard?.writeText(profileData.email);
          setCopiedNotice(true);
        } catch {
          // Ignore clipboard permission errors in restricted contexts
        }
        setOpen(false);
        return;
      }

      if (cmd.href) {
        setOpen(false);
        if (onNavigate) {
          onNavigate(cmd.href);
          return;
        }

        if (cmd.external) {
          window.open(cmd.href, "_blank", "noopener,noreferrer");
        } else if (cmd.download) {
          const anchor = document.createElement("a");
          anchor.href = cmd.href;
          anchor.download = "Abdul_Hamid_IT_QA_CV.pdf";
          document.body.appendChild(anchor);
          anchor.click();
          document.body.removeChild(anchor);
        } else {
          window.location.assign(cmd.href);
        }
      }
    },
    [onNavigate, profileData.email, setOpen]
  );

  // Focus trap inside modal + Arrow / Enter navigation
  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredCommands.length > 0) {
        setActiveIndex(
          (prev) =>
            (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      }
      return;
    }

    if (event.key === "Enter" && filteredCommands[safeActiveIndex]) {
      event.preventDefault();
      void executeCommand(filteredCommands[safeActiveIndex]);
      return;
    }

    if (event.key === "Tab" && dialogRef.current) {
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const activeCommand = filteredCommands[safeActiveIndex];

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Quick Jump Folio Navigator (Ctrl+K)"
          className={cn(
            "inline-flex items-center justify-between gap-3 rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] px-3 py-1.5 font-mono text-xs text-[#635749] transition-colors cursor-pointer",
            "hover:border-[#7A5A3E] hover:bg-[#E7E1D6] hover:text-[#3E3328]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E]",
            triggerClassName
          )}
        >
          <span className="inline-flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5 text-[#7A5A3E]" aria-hidden="true" />
            <span>Quick Jump</span>
          </span>
          <kbd className="inline-flex items-center gap-0.5 rounded-[2px] border border-[#CFC6B8] bg-[#E7E1D6] px-1.5 py-0.5 text-[10px] text-[#4E3B2B]">
            <Command className="h-2.5 w-2.5" aria-hidden="true" />
            <span>K</span>
          </kbd>
        </button>
      )}

      <span role="status" aria-live="polite" className="sr-only">
        {copiedNotice ? `${profileData.email} copied to clipboard` : ""}
      </span>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[10vh] sm:pt-[14vh]">
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? REDUCED_TRANSITION
                  : { duration: 0.16, ease: COPTIC_EASE }
              }
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-[#3E3328]/55 backdrop-blur-[2px]"
            />

            {/* Dialog Surface */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Quick Folio Navigator"
              onKeyDown={handleDialogKeyDown}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0.9, y: -8, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, scale: 0.985 }
              }
              transition={
                prefersReducedMotion
                  ? REDUCED_TRANSITION
                  : { duration: 0.2, ease: COPTIC_EASE }
              }
              className="relative z-10 w-full max-w-xl overflow-hidden border border-[#4E3B2B] bg-[#F1ECE2] text-[#3E3328] shadow-[0_24px_48px_rgba(62,51,40,0.28)]"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-2.5 border-b border-[#BDB2A0] bg-[#E7E1D6] px-4 py-3">
                <Search
                  className="h-4 w-4 shrink-0 text-[#7A5A3E]"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-palette-listbox"
                  aria-activedescendant={
                    activeCommand ? `cmd-opt-${activeCommand.id}` : undefined
                  }
                  aria-label="Search projects, sections, or actions"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Jump to case study, QA workbench, CV PDF, or email..."
                  className="w-full bg-transparent font-mono text-xs text-[#3E3328] placeholder:text-[#635749] focus:outline-none sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close quick navigator"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#BDB2A0] bg-[#F1ECE2] text-[#4E3B2B] hover:bg-[#DCC9AC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5A3E] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Results Listbox */}
              <div
                id="command-palette-listbox"
                role="listbox"
                aria-label="Folio Navigation Commands"
                className="max-h-[60vh] overflow-y-auto p-2"
              >
                {filteredCommands.length === 0 ? (
                  <div className="px-4 py-8 text-center font-mono text-xs text-[#635749]">
                    No matching case studies or actions for &ldquo;{query}&rdquo;.
                  </div>
                ) : (
                  filteredCommands.map((cmd, idx) => {
                    const isSelected = idx === safeActiveIndex;
                    const showGroupHeader =
                      idx === 0 || filteredCommands[idx - 1].group !== cmd.group;

                    return (
                      <React.Fragment key={cmd.id}>
                        {showGroupHeader && (
                          <div className="px-2.5 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#7A5A3E]">
                            {cmd.group}
                          </div>
                        )}
                        <button
                          id={`cmd-opt-${cmd.id}`}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => void executeCommand(cmd)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-[2px] px-3 py-2.5 text-left transition-colors cursor-pointer",
                            isSelected
                              ? "bg-[#4E3B2B] text-[#F1ECE2]"
                              : "text-[#3E3328] hover:bg-[#E7E1D6]"
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={cn(
                                "shrink-0",
                                isSelected
                                  ? "text-[#DCC9AC]"
                                  : "text-[#7A5A3E]"
                              )}
                            >
                              {cmd.actionType === "copy-email" ? (
                                copiedNotice ? (
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-4 w-4" aria-hidden="true" />
                                )
                              ) : cmd.download ? (
                                <Download className="h-4 w-4" aria-hidden="true" />
                              ) : cmd.external ? (
                                <ExternalLink
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              ) : cmd.group === "Case Studies" ? (
                                <FolderKanban
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              ) : (
                                <FileText className="h-4 w-4" aria-hidden="true" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate font-mono text-xs font-semibold">
                                {cmd.title}
                              </div>
                              <div
                                className={cn(
                                  "truncate [font-family:var(--font-serif,'Source_Serif_4',Georgia,serif)] text-xs",
                                  isSelected
                                    ? "text-[#E7E1D6]/85"
                                    : "text-[#635749]"
                                )}
                              >
                                {cmd.subtitle}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              "h-3.5 w-3.5 shrink-0",
                              isSelected
                                ? "text-[#DCC9AC]"
                                : "text-[#BDB2A0]"
                            )}
                          />
                        </button>
                      </React.Fragment>
                    );
                  })
                )}
              </div>

              {/* Footer Shortcuts Hint */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#CFC6B8] bg-[#E7E1D6]/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#635749]">
                <span>↑↓ Navigate · ↵ Select · Esc Close</span>
                <span>Coptic Folio Index</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
