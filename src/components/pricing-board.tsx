"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import {
  formatPriceRange,
  type Currency,
  type ExchangeRate,
} from "@/lib/currency";
import type { Portfolio } from "@/lib/portfolio-schema";

type PricingGroup = Portfolio["services"]["pricingGroups"][number];
type PricingPackage = PricingGroup["packages"][number];

type PricingBoardProps = {
  groups: PricingGroup[];
  email: string;
  firstName: string;
  note: string;
  exchangeRate: ExchangeRate;
};

function groupAnchor(index: number) {
  return `pricing-${index + 1}`;
}

function RateChip({ exchangeRate }: { exchangeRate: ExchangeRate }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 font-mono text-[10px] tracking-[0.05em] text-muted-foreground">
      <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
        <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-success" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
      </span>
      <span>
        $1 = <span className="text-foreground">₱{exchangeRate.rate.toFixed(2)}</span>
      </span>
    </span>
  );
}

function CurrencyToggle({
  currency,
  rate,
  onToggle,
}: {
  currency: Currency;
  rate: number;
  onToggle: () => void;
}) {
  const isUsd = currency === "USD";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isUsd}
      aria-label={`Show prices in US dollars. Current rate: 1 US dollar = ${rate.toFixed(2)} Philippine pesos.`}
      onClick={onToggle}
      className="relative inline-flex h-10 w-[7.5rem] shrink-0 items-center rounded-full border border-border bg-card/80 p-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-accent/50"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[3.5rem] rounded-full bg-accent shadow-[0_0_20px_rgba(91,140,255,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isUsd ? "translate-x-[3.5rem]" : "translate-x-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`relative z-10 flex-1 text-center transition-colors duration-300 ${
          isUsd ? "text-muted-foreground" : "text-accent-foreground"
        }`}
      >
        ₱ PHP
      </span>
      <span
        aria-hidden="true"
        className={`relative z-10 flex-1 text-center transition-colors duration-300 ${
          isUsd ? "text-accent-foreground" : "text-muted-foreground"
        }`}
      >
        $ USD
      </span>
    </button>
  );
}

function PackageRow({
  pkg,
  currency,
  rate,
  email,
  firstName,
  reducedMotion,
}: {
  pkg: PricingPackage;
  currency: Currency;
  rate: number;
  email: string;
  firstName: string;
  reducedMotion: boolean;
}) {
  const priceLabel = formatPriceRange(
    pkg.priceMin,
    pkg.priceMax,
    currency,
    rate,
  );
  const subject = `Project inquiry: ${pkg.name}`;
  const body = `Hi ${firstName},\n\nI'm interested in the ${pkg.name} package. Here's a bit about my project:\n\nWhat I need:\nTimeline:\nBudget range:\n\nThanks,\n`;
  const inquiryLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <article className="group grid gap-5 border-b border-border/60 py-7 md:grid-cols-12 md:gap-6 md:py-8">
      <div className="md:col-span-7">
        <h4 className="font-display text-xl font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-accent md:text-[1.35rem]">
          {pkg.name}
        </h4>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          {pkg.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {pkg.includes.map((item, index) => (
            <li
              key={`${item}-${index}`}
              className="flex items-start gap-2 text-[13px] leading-snug text-muted-foreground"
            >
              <Check
                size={13}
                strokeWidth={2}
                aria-hidden="true"
                className="mt-[3px] shrink-0 text-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-start md:col-span-5 md:items-end md:text-right">
        <motion.span
          key={`${currency}-${priceLabel}`}
          initial={reducedMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.28,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.03em] text-foreground tabular-nums sm:text-[1.8rem]"
        >
          {priceLabel}
        </motion.span>
        <span className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/65">
          {currency === "PHP" ? "PHP · range" : "USD · approx."}
        </span>
        <a
          href={inquiryLink}
          aria-label={`Inquire about ${pkg.name}`}
          className="link-underline group/inquire mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-accent"
        >
          Inquire
          <ArrowUpRight
            size={13}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover/inquire:-translate-y-0.5 group-hover/inquire:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  );
}

export function PricingBoard({
  groups,
  email,
  firstName,
  note,
  exchangeRate,
}: PricingBoardProps) {
  const [currency, setCurrency] = useState<Currency>("PHP");
  const [activeGroup, setActiveGroup] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());
  const rate = exchangeRate.rate;
  const formattedRate = rate.toFixed(2);

  useEffect(() => {
    const sections = groups
      .map((_, index) => document.getElementById(groupAnchor(index)))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sections.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActiveGroup(index);
        });
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [groups]);

  const toggleCurrency = () =>
    setCurrency((current) => (current === "PHP" ? "USD" : "PHP"));

  return (
    <>
      <div className="sticky top-[75px] z-30 border-y border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex items-center justify-between gap-3 lg:hidden">
              <RateChip exchangeRate={exchangeRate} />
              <CurrencyToggle
                currency={currency}
                rate={rate}
                onToggle={toggleCurrency}
              />
            </div>

            <nav
              aria-label="Package categories"
              className="-mx-6 flex items-center gap-1 overflow-x-auto px-6 pb-0.5 lg:mx-0 lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {groups.map((group, index) => {
                const isActive = index === activeGroup;

                return (
                  <a
                    key={`${group.navLabel}-${index}`}
                    href={`#${groupAnchor(index)}`}
                    onClick={() => setActiveGroup(index)}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "bg-white/[0.08] text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1 w-1 rounded-full transition-colors ${
                        isActive ? "bg-accent" : "bg-muted-foreground/40"
                      }`}
                    />
                    {group.navLabel}
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <RateChip exchangeRate={exchangeRate} />
              <CurrencyToggle
                currency={currency}
                rate={rate}
                onToggle={toggleCurrency}
              />
            </div>
          </div>
        </div>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {currency === "USD"
          ? `Prices shown in US dollars, converted at 1 US dollar = ${formattedRate} Philippine pesos.`
          : "Prices shown in Philippine pesos."}
      </span>

      <div className="mx-auto max-w-7xl px-6">
        {groups.map((group, groupIndex) => (
          <section
            key={`${group.title}-${groupIndex}`}
            id={groupAnchor(groupIndex)}
            data-pricing-group
            aria-labelledby={`pricing-heading-${groupIndex + 1}`}
            className={`grid scroll-mt-[13rem] gap-8 border-border/70 py-12 lg:scroll-mt-[9.5rem] lg:grid-cols-12 lg:gap-10 lg:py-16 ${
              groupIndex === 0 ? "" : "border-t"
            }`}
          >
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-[10.5rem]">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span className="text-accent">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-border" />
                  <span>
                    {group.packages.length}{" "}
                    {group.packages.length === 1 ? "package" : "packages"}
                  </span>
                </div>
                <h3
                  id={`pricing-heading-${groupIndex + 1}`}
                  className="mt-4 max-w-xs font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-foreground md:text-4xl"
                >
                  {group.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-border/60">
                {group.packages.map((pkg, packageIndex) => (
                  <PackageRow
                    key={`${pkg.name}-${packageIndex}`}
                    pkg={pkg}
                    currency={currency}
                    rate={rate}
                    email={email}
                    firstName={firstName}
                    reducedMotion={reducedMotion}
                  />
                ))}
              </div>
            </div>
          </section>
        ))}

        <div className="grid gap-6 border-t border-border/70 py-10 lg:grid-cols-12 lg:gap-10">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground lg:col-span-7">
            {note}
          </p>
          <div className="font-mono text-[10px] leading-relaxed tracking-[0.05em] text-muted-foreground/70 lg:col-span-5 lg:text-right">
            <p>
              USD prices are converted from PHP at $1 = ₱{formattedRate} and
              rounded to the nearest dollar.
            </p>
            <p className="mt-1.5">
              {exchangeRate.source === "live" && exchangeRate.asOf ? (
                <>
                  Rate updated {exchangeRate.asOf} via{" "}
                  <a
                    href="https://www.exchangerate-api.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-muted-foreground transition-colors hover:text-foreground"
                  >
                    ExchangeRate-API
                  </a>
                  .
                </>
              ) : (
                <>Reference rate used when no live rate is available.</>
              )}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
