import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import type { Portfolio } from "@/lib/portfolio-schema";

type AboutProps = {
  content: Portfolio["about"];
  profile: Portfolio["profile"];
};

export const About = ({ content, profile }: AboutProps) => {
  const { manifesto, card, focus, toolbox, currently } = content;

  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          index={content.header.index}
          label={content.header.label}
          title={
            <>
              {content.header.title}{" "}
              <span className="text-muted-foreground">
                {content.header.accent}
              </span>
            </>
          }
          description={content.header.description}
        />

        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Manifesto */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-8 md:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
              />
              <div>
                <p className="font-display text-3xl font-medium leading-[1.15] tracking-[-0.03em] text-balance text-foreground md:text-4xl">
                  {manifesto.before}{" "}
                  <span className="text-accent">{manifesto.accent}</span>{" "}
                  {manifesto.middle}{" "}
                  <span className="text-outline-strong">
                    {manifesto.outline}
                  </span>
                </p>
                {manifesto.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`max-w-lg text-sm leading-relaxed text-muted-foreground ${
                      index === 0 ? "mt-7" : "mt-4"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {manifesto.footerNote}
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-accent"
                />
              </div>
            </div>
          </Reveal>

          {/* Profile */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="relative flex h-full min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-8 text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid opacity-[0.15]"
              />
              <div className="relative mt-2">
                <div
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-accent/40 via-transparent to-[#a855f7]/30 opacity-70 blur-md"
                />
                <Image
                  src="/pt1.png"
                  alt={`Portrait of ${profile.name}`}
                  width={144}
                  height={144}
                  sizes="144px"
                  className="relative h-36 w-36 rounded-full border border-white/15 object-cover"
                />
              </div>

              <h3 className="relative mt-7 font-display text-xl font-medium tracking-tight text-foreground">
                {profile.name}
              </h3>
              <p className="relative mt-1 break-words font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {card.roleLine}
              </p>

              <span className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/10 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-success">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success" />
                {card.badge}
              </span>

              <div className="relative mt-8 grid w-full grid-cols-1 gap-3 text-left min-[380px]:grid-cols-2">
                {card.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-border/70 bg-background/50 px-4 py-3"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-foreground">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Focus */}
          <Reveal delay={0.05} className="min-w-0 lg:col-span-4">
            <div className="h-full min-w-0 rounded-3xl border border-border/70 bg-card/40 p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {focus.label}
              </p>
              <ul className="mt-6 space-y-4">
                {focus.items.map((area, index) => (
                  <li
                    key={`${area}-${index}`}
                    className="flex items-center gap-3 border-b border-border/50 pb-4 last:border-0 last:pb-0"
                  >
                    <span className="font-mono text-[9px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Toolbox */}
          <Reveal delay={0.1} className="min-w-0 lg:col-span-4">
            <div className="h-full min-w-0 rounded-3xl border border-border/70 bg-card/40 p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {toolbox.label}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {toolbox.items.map((tool, index) => (
                  <span
                    key={`${tool}-${index}`}
                    className="rounded-full border border-border/70 bg-background/50 px-3 py-1.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Currently */}
          <Reveal delay={0.15} className="min-w-0 lg:col-span-4">
            <div className="relative h-full min-w-0 overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl"
              />
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {currently.label}
              </p>
              <p className="mt-6 font-display text-lg leading-snug tracking-tight text-foreground">
                {currently.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {currently.description}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
