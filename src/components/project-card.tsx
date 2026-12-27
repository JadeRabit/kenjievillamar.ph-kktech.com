"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, MonitorPlay, Play } from "lucide-react";
import { LiveBadge } from "@/components/live-badge";
import { LivePreviewModal } from "@/components/live-preview-modal";
import type { Portfolio } from "@/lib/portfolio-schema";
import { getLiveAddress, isLiveProject } from "@/lib/project-url";

type Project = Portfolio["projects"]["items"][number];
type ProjectTheme = Project["theme"];

const themes: Record<ProjectTheme, { gradient: string; glow: string }> = {
  blue: {
    gradient: "from-[#0b1b3f] via-[#0a0e19] to-[#07070a]",
    glow: "bg-[#5b8cff]/20",
  },
  emerald: {
    gradient: "from-[#0c211b] via-[#090f0d] to-[#07070a]",
    glow: "bg-[#34d399]/20",
  },
  violet: {
    gradient: "from-[#1c1033] via-[#100b18] to-[#07070a]",
    glow: "bg-[#a855f7]/20",
  },
  cyan: {
    gradient: "from-[#0a2028] via-[#080f12] to-[#07070a]",
    glow: "bg-[#22d3ee]/20",
  },
};

function FauxDashboard() {
  return (
    <div className="grid h-full grid-cols-[64px_1fr] gap-4 p-4 md:grid-cols-[84px_1fr] md:p-5">
      <div className="space-y-2.5">
        <div className="h-2 w-10 rounded-full bg-white/20" />
        <div className="h-1.5 w-full rounded-full bg-white/10" />
        <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
        <div className="h-1.5 w-full rounded-full bg-white/10" />
        <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
      </div>
      <div>
        <div className="flex items-center justify-between gap-4">
          <div className="h-2 w-24 rounded-full bg-white/20 md:w-36" />
          <div className="h-5 w-12 rounded-full bg-white/10" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-2.5">
            <div className="h-1 w-6 rounded-full bg-white/15" />
            <div className="mt-2 h-2 w-8 rounded-full bg-white/25" />
          </div>
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-2.5">
            <div className="h-1 w-6 rounded-full bg-white/15" />
            <div className="mt-2 h-2 w-8 rounded-full bg-white/25" />
          </div>
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-2.5">
            <div className="h-1 w-6 rounded-full bg-white/15" />
            <div className="mt-2 h-2 w-8 rounded-full bg-white/25" />
          </div>
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-white/10" />
          <div className="h-1.5 w-11/12 rounded-full bg-white/10" />
          <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
          <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}

/**
 * Decorative, non-interactive live preview embedded inside the card. Loads
 * only when the card approaches the viewport and fades in over the cover image
 * (or faux dashboard) once the site has loaded.
 */
function InlineLiveFrame({ src, title }: { src: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");

  useEffect(() => {
    if (shouldLoad) return;

    const node = containerRef.current;

    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setShouldLoad(true));

      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || state !== "loading") return;

    const timer = window.setTimeout(() => {
      setState((current) => (current === "loading" ? "failed" : current));
    }, 9000);

    return () => window.clearTimeout(timer);
  }, [shouldLoad, state]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      {shouldLoad && state !== "failed" ? (
        <iframe
          src={src}
          title={`${title} live preview`}
          tabIndex={-1}
          loading="lazy"
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer-when-downgrade"
          className={`absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0 bg-white transition-opacity duration-700 ${
            state === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}

function ProjectVisual({
  project,
  embeddable,
}: {
  project: Project;
  embeddable: boolean;
}) {
  const style = themes[project.theme];
  const live = isLiveProject(project.liveUrl);
  const inlineLive = live && embeddable;

  return (
    <div
      className={`relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${style.gradient}`}
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-20"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full blur-3xl ${style.glow}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-5 select-none font-display text-[5.5rem] font-bold leading-none tracking-[-0.06em] text-white/[0.04] md:text-[7rem]"
      >
        {project.short}
      </span>

      {/* Browser-style window */}
      <div className="absolute inset-x-5 bottom-5 top-9 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/45 backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-[1.02] md:inset-x-7 md:bottom-6 md:top-11">
        <div className="flex shrink-0 items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[8px] tracking-[0.06em] text-white/45">
            {live ? (
              <>
                <Globe
                  size={9}
                  aria-hidden="true"
                  className="shrink-0 text-emerald-300/80"
                />
                <span className="truncate">{getLiveAddress(project.liveUrl)}</span>
              </>
            ) : (
              <span className="truncate">
                {project.image ? "Cover image" : "Project preview"}
              </span>
            )}
          </span>
          {live ? (
            <LiveBadge compact className="shrink-0" />
          ) : (
            <span className="ml-1 shrink-0 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
              Preview
            </span>
          )}
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} cover`}
              fill
              unoptimized
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <FauxDashboard />
          )}
          {inlineLive ? (
            <InlineLiveFrame src={project.liveUrl} title={project.title} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  embeddable,
}: {
  project: Project;
  index: number;
  embeddable: boolean;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const live = isLiveProject(project.liveUrl);
  const isExternal = project.linkHref.startsWith("http");
  const number = String(index + 1).padStart(2, "0");
  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <article className="group grid gap-7 rounded-[2rem] border border-border/60 bg-card/30 p-3 transition-colors duration-500 hover:border-border md:p-4 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div
        className={`relative lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}
      >
        <ProjectVisual project={project} embeddable={embeddable} />

        {live ? (
          <button
            type="button"
            onClick={openModal}
            aria-label={`Open live preview of ${project.title}`}
            className="group/preview absolute inset-0 z-30 flex items-end justify-center rounded-2xl pb-8 focus-visible:outline-offset-4 md:pb-9"
          >
            <span className="pointer-events-none inline-flex translate-y-2 items-center gap-2 rounded-full border border-white/15 bg-black/70 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white opacity-0 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible/preview:translate-y-0 group-focus-visible/preview:opacity-100">
              <Play size={11} aria-hidden="true" className="fill-current" />
              Live preview
            </span>
          </button>
        ) : null}
      </div>

      <div
        className={`px-2 pb-4 lg:col-span-5 lg:px-0 lg:pb-0 ${
          index % 2 === 1 ? "lg:order-1" : ""
        }`}
      >
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          <span className="text-accent">{number}</span>
          <span aria-hidden="true" className="h-px w-6 bg-border" />
          <span>{project.year}</span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground transition-colors duration-300 group-hover:text-accent md:text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech, techIndex) => (
            <li
              key={`${tech}-${techIndex}`}
              className="rounded-full border border-border/70 bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {live ? (
            <>
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_28px_rgba(91,140,255,0.3)]"
              >
                <MonitorPlay size={13} aria-hidden="true" />
                Live view
              </button>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
              >
                Open live site
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            </>
          ) : null}

          <a
            href={project.linkHref}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={`group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-accent ${
              live ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            {project.linkLabel}
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      {live && modalOpen ? (
        <LivePreviewModal
          onClose={closeModal}
          title={project.title}
          liveUrl={project.liveUrl}
          embedAllowed={embeddable}
        />
      ) : null}
    </article>
  );
}
