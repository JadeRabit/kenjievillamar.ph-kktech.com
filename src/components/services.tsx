import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { serviceIcons } from "@/components/service-icons";
import type { Portfolio } from "@/lib/portfolio-schema";

export const Services = ({ content }: { content: Portfolio["services"] }) => {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 md:py-32">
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

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {content.items.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const isFeature = index === 0;

            return (
              <Reveal
                key={`${service.title}-${index}`}
                delay={index * 0.05}
                className={
                  isFeature
                    ? "md:col-span-2 lg:col-span-3 lg:row-span-2"
                    : "lg:col-span-3"
                }
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 p-7 transition-all duration-300 hover:border-accent/40 md:p-8 ${
                    isFeature
                      ? "bg-gradient-to-br from-[#101a30] via-card to-background"
                      : "bg-card/40 hover:bg-card/70"
                  }`}
                >
                  {isFeature && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-8 right-3 select-none font-display text-[9rem] font-bold leading-none tracking-[-0.06em] text-white/[0.035]"
                      >
                        01
                      </span>
                    </>
                  )}

                  <div className="relative flex items-center justify-between">
                    <span
                      className={`flex items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isFeature
                          ? "h-14 w-14 border-accent/30 bg-accent/10 text-accent"
                          : "h-11 w-11 border-border bg-background/60 text-accent group-hover:border-accent/40 group-hover:bg-accent group-hover:text-accent-foreground"
                      }`}
                    >
                      <Icon
                        size={isFeature ? 24 : 20}
                        aria-hidden="true"
                        strokeWidth={1.6}
                      />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3
                    className={`relative mt-8 font-display font-medium tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-accent ${
                      isFeature ? "text-3xl md:text-4xl" : "text-xl"
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`relative mt-3 text-sm leading-relaxed text-muted-foreground ${
                      isFeature ? "max-w-md" : ""
                    }`}
                  >
                    {service.description}
                  </p>

                  {service.deliverables.length > 0 && (
                    <ul className="relative mt-8 space-y-3 border-t border-border/70 pt-6">
                      {service.deliverables.map((item, itemIndex) => (
                        <li
                          key={`${item}-${itemIndex}`}
                          className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-accent"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="relative mt-auto flex justify-end pt-6">
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 rounded-full border border-border/80 bg-card/50 py-3.5 pl-6 pr-5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground backdrop-blur-xl transition-all duration-300 hover:border-accent/60 hover:bg-card hover:shadow-[0_0_36px_rgba(91,140,255,0.12)]"
            >
              Explore services &amp; pricing
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border/80 bg-background/60 text-accent transition-colors duration-300 group-hover:border-accent/40">
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
