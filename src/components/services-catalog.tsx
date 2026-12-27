import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { serviceIcons } from "@/components/service-icons";
import type { Portfolio } from "@/lib/portfolio-schema";

type Profile = Portfolio["profile"];
type ServicesPageContent = Portfolio["services"]["page"];

function inquiryHref(profile: Profile, subject: string, body: string) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ServicesHero({
  page,
  profile,
  serviceCount,
  packageCount,
  groupCount,
}: {
  page: ServicesPageContent;
  profile: Profile;
  serviceCount: number;
  packageCount: number;
  groupCount: number;
}) {
  const { header } = page;
  const projectHref = inquiryHref(
    profile,
    "Project inquiry",
    `Hi ${profile.shortName.split(" ")[0] || profile.shortName},\n\nI'd like to talk about a project.\n\nWhat I need:\nTimeline:\nBudget range:\n\nThanks,\n`,
  );

  const stats = [
    { value: String(serviceCount).padStart(2, "0"), label: "Service areas" },
    { value: String(packageCount).padStart(2, "0"), label: "Scoped packages" },
    { value: String(groupCount).padStart(2, "0"), label: "Package categories" },
    { value: "PHP / USD", label: "Pricing currencies" },
  ];

  return (
    <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[6%] top-[-12%] h-[34rem] w-[34rem] rounded-full bg-accent/[0.11] blur-[150px]" />
        <div className="absolute right-[-6%] top-20 h-[26rem] w-[26rem] rounded-full bg-[#a855f7]/[0.07] blur-[130px]" />
        <div className="mask-fade bg-grid absolute inset-0 opacity-[0.2]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          <Reveal className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="text-accent">{header.index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <span>{header.label}</span>
            </div>
            <h1 className="mt-7 font-display text-[clamp(2.9rem,7.4vw,6.5rem)] font-medium leading-[0.93] tracking-[-0.05em] text-balance">
              <span className="block text-foreground">{header.title}</span>
              <span className="block bg-gradient-to-r from-accent via-[#9db8ff] to-[#c4b5fd] bg-clip-text pb-2 text-transparent">
                {header.accent}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              {header.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_36px_rgba(91,140,255,0.35)]"
              >
                Browse packages
                <ArrowDown
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={projectHref}
                className="link-underline group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Start a project
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border/70 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-surface/85 px-5 py-5 backdrop-blur-sm md:px-6 md:py-6"
              >
                <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  {stat.label}
                </dt>
                <dd
                  className={`mt-2 font-display font-medium tracking-[-0.03em] text-foreground tabular-nums ${
                    index === stats.length - 1
                      ? "text-2xl md:text-[1.75rem]"
                      : "text-3xl md:text-4xl"
                  }`}
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesIndex({
  content,
}: {
  content: Portfolio["services"];
}) {
  const { items } = content;
  const header = content.page.capabilitiesHeader;

  return (
    <section id="capabilities" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeader
            index={header.index}
            label={header.label}
            title={
              <>
                {header.title}{" "}
                <span className="text-muted-foreground">{header.accent}</span>
              </>
            }
            description={header.description}
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="border-t border-border/70">
            {items.map((service, index) => {
              const Icon = serviceIcons[service.icon];

              return (
                <article
                  key={`${service.title}-${index}`}
                  className="group grid gap-5 border-b border-border/70 py-8 transition-colors duration-300 lg:grid-cols-12 lg:gap-8 lg:py-10"
                >
                  <div className="flex items-center gap-3 lg:col-span-1 lg:items-start">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-5 bg-border lg:mt-[0.45rem] lg:block"
                    />
                  </div>

                  <div className="lg:col-span-5">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card/60 text-accent transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-accent-foreground">
                        <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.025em] text-foreground transition-colors duration-300 group-hover:text-accent md:text-[1.7rem]">
                          {service.title}
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 lg:col-start-8">
                    {service.deliverables.length > 0 ? (
                      <>
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/60">
                          What&apos;s included
                        </p>
                        <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item, itemIndex) => (
                            <li
                              key={`${item}-${itemIndex}`}
                              className="flex items-start gap-2.5 text-[13px] leading-snug text-muted-foreground"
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
                      </>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesCta({
  cta,
  profile,
  homePath = "/",
}: {
  cta: ServicesPageContent["cta"];
  profile: Profile;
  homePath?: string;
}) {
  const projectHref = inquiryHref(
    profile,
    "Project inquiry",
    `Hi ${profile.shortName.split(" ")[0] || profile.shortName},\n\nI'd like to talk about a project.\n\nWhat I need:\nTimeline:\nBudget range:\n\nThanks,\n`,
  );

  return (
    <section className="relative pb-24 pt-4 md:pb-32 md:pt-8">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-gradient-to-br from-[#101a30] via-card to-background p-8 md:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="bg-grid pointer-events-none absolute inset-0 opacity-[0.12]"
            />

            <div className="relative grid gap-9 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                  {cta.label}
                </p>
                <h2 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-balance text-foreground md:text-5xl lg:text-6xl">
                  {cta.title}{" "}
                  <span className="text-muted-foreground">{cta.accent}</span>
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {cta.description}
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <a
                  href={projectHref}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_36px_rgba(91,140,255,0.35)]"
                >
                  {cta.primaryLabel}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <Link
                  href={`${homePath}#home`}
                  className="link-underline group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {cta.secondaryLabel}
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
