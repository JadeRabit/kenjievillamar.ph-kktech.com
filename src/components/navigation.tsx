"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { resolveNavHref } from "@/lib/navigation";
import type { Portfolio } from "@/lib/portfolio-schema";

type NavigationProps = {
  content: Portfolio["navigation"];
  profile: Portfolio["profile"];
  homePath?: string;
  /** Page-level route currently being viewed, when it is not a home section. */
  activePage?: string;
};

export const Navigation = ({
  content,
  profile,
  homePath = "",
  activePage,
}: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(
    activePage ?? (homePath ? null : "home"),
  );
  const { scrollY, scrollYProgress } = useScroll();

  const links = content.map((item) => ({
    id: item.id,
    href: resolveNavHref(item.id, homePath),
    label: item.label,
  }));
  const contactLink = content.find((item) => item.id === "contact");
  const homeHref = `${homePath}#home`;
  const contactHref = resolveNavHref("contact", homePath);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  useEffect(() => {
    const sectionIds = Array.from(
      new Set(["home", ...content.map((item) => item.id)]),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [content]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-accent via-[#9db8ff] to-transparent"
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/70 bg-background/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-[74px] max-w-7xl items-center justify-between px-6"
        >
          <a href={homeHref} className="group flex items-center gap-3">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card font-display text-sm font-semibold text-foreground transition-colors group-hover:border-accent/60">
              {profile.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                {profile.shortName}
              </span>
              <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                {profile.role}
              </span>
            </span>
          </a>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-border/80 bg-card/50 p-1.5 backdrop-blur-xl lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.id ? "location" : undefined}
                className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  active === link.id
                    ? "bg-white/10 text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {contactLink ? (
              <a
                href={contactHref}
                className="group hidden items-center gap-2.5 rounded-full border border-border bg-card/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground backdrop-blur-xl transition-colors hover:border-accent/60 sm:inline-flex"
              >
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-success" />
                Let&apos;s talk
                <ArrowUpRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/50 text-foreground transition-colors hover:border-accent/60 lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X width={18} height={18} aria-hidden="true" />
              ) : (
                <Menu width={18} height={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex min-h-[100svh] flex-col overflow-y-auto bg-background/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.35 }}
                  className="flex items-baseline justify-between border-b border-border/70 py-5"
                >
                  <span
                    className={`font-display text-3xl font-medium tracking-tight ${
                      index === links.length - 1
                        ? "text-accent"
                        : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto pt-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {profile.availability}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-block font-display text-lg text-foreground transition-colors hover:text-accent"
              >
                {profile.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
