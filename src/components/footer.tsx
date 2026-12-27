import { ArrowUp, ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { resolveNavHref } from "@/lib/navigation";
import type { Portfolio } from "@/lib/portfolio-schema";

type FooterProps = {
  content: Portfolio["footer"];
  profile: Portfolio["profile"];
  navigation: Portfolio["navigation"];
  homePath?: string;
};

export const Footer = ({
  content,
  profile,
  navigation,
  homePath = "",
}: FooterProps) => {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 pt-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href={`${homePath}#home`}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card font-display text-sm font-semibold text-foreground">
                {profile.initials}
              </span>
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                {profile.shortName}
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {content.blurb}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-5 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-foreground"
            >
              {profile.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
              {content.menuLabel}
            </p>
            <ul className="mt-5 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={resolveNavHref(item.id, homePath)}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
              {content.connectLabel}
            </p>
            <div className="mt-5 space-y-2.5">
              {profile.socials.map((social, index) => (
                <a
                  key={`${social.label}-${index}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.icon === "github" ? (
                    <GithubIcon width={14} height={14} />
                  ) : social.icon === "linkedin" ? (
                    <LinkedinIcon width={14} height={14} />
                  ) : (
                    <Globe size={14} aria-hidden="true" />
                  )}
                  {social.label}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-16 select-none overflow-hidden text-center"
        >
          <span className="text-outline inline-block whitespace-nowrap font-display text-[clamp(4rem,20vw,15rem)] font-bold leading-[0.8] tracking-[-0.07em] opacity-50">
            {content.bigWord}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-border/60 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em]">
              {content.credit}
            </p>
            <a
              href={`${homePath}#home`}
              className="group inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent"
            >
              {content.backToTopLabel}
              <ArrowUp
                size={12}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
