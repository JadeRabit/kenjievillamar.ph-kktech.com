"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Globe, Mail } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import type { Portfolio } from "@/lib/portfolio-schema";

type ContactProps = {
  content: Portfolio["contact"];
  profile: Portfolio["profile"];
};

export const Contact = ({ content, profile }: ContactProps) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name || "your website"}`,
    );
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
        <div className="mask-fade bg-grid absolute inset-0 opacity-20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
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

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {content.emailLabel}
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline mt-3 inline-block max-w-full font-display text-xl font-medium tracking-[-0.02em] text-foreground transition-colors [overflow-wrap:anywhere] hover:text-accent sm:text-2xl md:text-3xl"
              >
                {profile.email}
              </a>

              <div className="mt-10 border-t border-border/70">
                {profile.socials.map((social, index) => (
                  <a
                    key={`${social.label}-${index}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border-b border-border/70 py-4 transition-colors hover:text-accent"
                  >
                    {social.icon === "github" ? (
                      <GithubIcon width={16} height={16} className="shrink-0" />
                    ) : social.icon === "linkedin" ? (
                      <LinkedinIcon
                        width={16}
                        height={16}
                        className="shrink-0"
                      />
                    ) : (
                      <Globe
                        size={16}
                        aria-hidden="true"
                        className="shrink-0"
                      />
                    )}
                    <span className="flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                        {social.label}
                      </span>
                      <span className="mt-1 block text-sm text-foreground transition-colors group-hover:text-accent">
                        {social.handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-border/70 bg-card/40 p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-success">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-success" />
                  {content.availability.label}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {content.availability.description}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div className="relative rounded-3xl border border-border/70 bg-card/40 p-6 backdrop-blur-xl md:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[24rem] flex-col items-center justify-center text-center"
                >
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success">
                    <CheckCircle2 width={26} height={26} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-foreground">
                    {content.form.successTitle}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {content.form.successBody} If it didn&apos;t, write directly
                    to{" "}
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-accent hover:underline"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 rounded-full border border-border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    {content.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-8 flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {content.form.title}
                    </p>
                    <Mail
                      size={16}
                      aria-hidden="true"
                      className="text-accent"
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground"
                      >
                        {content.form.nameLabel}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={content.form.namePlaceholder}
                        className="mt-2 w-full border-b border-border bg-transparent pb-3 text-sm text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground"
                      >
                        {content.form.emailFieldLabel}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={content.form.emailPlaceholder}
                        className="mt-2 w-full border-b border-border bg-transparent pb-3 text-sm text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-7">
                    <label
                      htmlFor="message"
                      className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground"
                    >
                      {content.form.messageLabel}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder={content.form.messagePlaceholder}
                      className="mt-2 w-full resize-none border-b border-border bg-transparent pb-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/40 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group mt-9 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-accent-foreground transition-all duration-300 hover:bg-[#7ba3ff] hover:shadow-[0_0_36px_rgba(91,140,255,0.35)]"
                  >
                    {content.form.submitLabel}
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>

                  <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground/60">
                    {content.form.note}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
