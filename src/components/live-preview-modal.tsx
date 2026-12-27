"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Globe, GlobeLock, Loader2, RefreshCw, X } from "lucide-react";
import { LiveBadge } from "@/components/live-badge";
import { getLiveAddress } from "@/lib/project-url";

type LivePreviewModalProps = {
  onClose: () => void;
  title: string;
  liveUrl: string;
  embedAllowed: boolean;
};

type FrameState = "loading" | "loaded" | "slow";

const SLOW_LOAD_MS = 9000;

/**
 * Mounted only while open (parent conditionally renders it), so preview state
 * starts fresh on every open and focus is restored when it unmounts.
 */
export function LivePreviewModal({
  onClose,
  title,
  liveUrl,
  embedAllowed,
}: LivePreviewModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [frameState, setFrameState] = useState<FrameState>("loading");

  // If the iframe never finishes loading, show a helpful fallback.
  useEffect(() => {
    if (!embedAllowed || frameState !== "loading") return;

    const timer = window.setTimeout(() => {
      setFrameState((current) => (current === "loading" ? "slow" : current));
    }, SLOW_LOAD_MS);

    return () => window.clearTimeout(timer);
  }, [embedAllowed, frameState]);

  // Scroll lock, Escape handling, focus trap, and focus restoration.
  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;

      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (element) => element.tagName === "IFRAME" || element.offsetParent !== null,
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(
      () => closeButtonRef.current?.focus(),
      40,
    );

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  const address = getLiveAddress(liveUrl);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-[min(780px,calc(100dvh-1.5rem))] w-[min(1120px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-card shadow-[0_40px_120px_rgba(0,0,0,0.65)] sm:h-[min(780px,calc(100dvh-3rem))] sm:w-[min(1120px,calc(100vw-3rem))]"
      >
        <header className="flex shrink-0 flex-col gap-3 border-b border-border/70 bg-background/85 px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
              <Globe
                size={11}
                aria-hidden="true"
                className="shrink-0 text-emerald-300/80"
              />
              <span className="truncate">{address}</span>
            </span>
            <LiveBadge className="shrink-0" />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                Live preview
              </p>
              <h2
                id={titleId}
                className="mt-1 truncate font-display text-lg font-medium tracking-[-0.02em] text-foreground"
              >
                {title}
              </h2>
            </div>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              Open live site
              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </header>

        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#08080b]">
          {embedAllowed ? (
            <>
              <iframe
                key={liveUrl}
                src={liveUrl}
                title={`${title} live preview`}
                onLoad={() => setFrameState("loaded")}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals"
                allow="fullscreen; clipboard-write"
                referrerPolicy="no-referrer-when-downgrade"
                className={`h-full w-full border-0 bg-white transition-opacity duration-500 ${
                  frameState === "loaded" ? "opacity-100" : "opacity-0"
                }`}
              />

              {frameState === "loading" ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#08080b]">
                  <Loader2
                    size={22}
                    className="animate-spin text-accent"
                    aria-hidden="true"
                  />
                  <p
                    role="status"
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
                  >
                    Loading live preview…
                  </p>
                </div>
              ) : null}

              {frameState === "slow" ? (
                <div className="absolute inset-0 flex items-center justify-center bg-[#08080b] p-6">
                  <div className="max-w-sm rounded-2xl border border-border/70 bg-card/80 p-6 text-center">
                    <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground">
                      <RefreshCw size={16} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-medium tracking-[-0.02em] text-foreground">
                      Taking a while to load
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      This site may block embedded previews or need a moment. You
                      can keep waiting or open it in a new tab.
                    </p>
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-[#7ba3ff]"
                    >
                      Open live site
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(91,140,255,0.12),transparent_60%)] p-6">
              <div className="max-w-md rounded-2xl border border-border/70 bg-card/80 p-7 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground">
                  <GlobeLock size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-foreground">
                  This site doesn&rsquo;t allow embedded previews.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Some live sites block being shown inside another page. You can
                  still open the full site in a new tab.
                </p>
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-foreground transition-colors hover:bg-[#7ba3ff]"
                >
                  Open live site
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <p className="mt-5 truncate font-mono text-[10px] tracking-[0.04em] text-muted-foreground/60">
                  {address}
                </p>
              </div>
            </div>
          )}
        </div>

        {embedAllowed ? (
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border/70 bg-background/80 px-4 py-2.5 sm:px-5">
            <p className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
              Preview not working? Some sites block embedding.
            </p>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground transition-colors hover:text-accent"
            >
              Open in new tab
              <ArrowUpRight
                size={11}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
